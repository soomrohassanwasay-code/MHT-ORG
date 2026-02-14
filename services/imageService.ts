
import { supabase } from '../lib/supabase';
import { Cause } from '../types';

let ASSET_CACHE: Record<string, string> = {};
let isInitialized = false;

/**
 * Handle Supabase errors and specific fetch failures
 */
const handleError = (error: any, context: string) => {
  if (error && (error.message === 'Failed to fetch' || error.name === 'TypeError')) {
    console.error(`Network Error in ${context}: Check Supabase connectivity or CORS settings.`);
    return new Error('Could not connect to the database. Please check your internet connection.');
  }
  return error;
};

// Updated to return the raw data array so consumers like AdminDashboard can use .find() on it.
export const fetchAllAssets = async (force = false) => {
  try {
    const { data, error } = await supabase.from('site_assets').select('*');
    if (error) throw error;
    
    const newCache: Record<string, string> = {};
    data?.forEach(asset => { 
      newCache[asset.asset_key] = asset.url; 
    });
    
    ASSET_CACHE = { ...ASSET_CACHE, ...newCache };
    isInitialized = true;
    return data || [];
  } catch (error) {
    throw handleError(error, 'fetchAllAssets');
  }
};

export const fetchSiteAsset = async (key: string, defaultValue: string): Promise<string> => {
  if (ASSET_CACHE[key]) return ASSET_CACHE[key];
  
  try {
    // If not initialized, do a targeted fetch but don't block the whole app
    const { data, error } = await supabase.from('site_assets').select('url').eq('asset_key', key).maybeSingle();
    if (error || !data || !data.url) return defaultValue;
    ASSET_CACHE[key] = data.url;
    return data.url;
  } catch (error) {
    handleError(error, `fetchSiteAsset(${key})`);
    return defaultValue; 
  }
};

export const updateSiteAsset = async (key: string, url: string, label?: string) => {
  try {
    const finalLabel = label || key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    
    const { error } = await supabase
      .from('site_assets')
      .upsert({ 
        asset_key: key, 
        url,
        asset_label: finalLabel 
      }, { onConflict: 'asset_key' });
    
    if (error) throw error;
    ASSET_CACHE[key] = url;
    return true;
  } catch (error) {
    throw handleError(error, 'updateSiteAsset');
  }
};

export const subscribeToAssets = (callback: (key: string, url: string) => void) => {
  try {
    return supabase.channel('site_assets_realtime').on('postgres_changes', { event: '*', schema: 'public', table: 'site_assets' }, (payload) => {
      const newData = payload.new as any;
      if (newData && newData.asset_key) {
        ASSET_CACHE[newData.asset_key] = newData.url;
        callback(newData.asset_key, newData.url);
      }
    }).subscribe();
  } catch (error) {
    console.error('Real-time subscription failed:', error);
    return { unsubscribe: () => {} };
  }
};

export const subscribeToCampaigns = (callback: () => void) => {
  try {
    return supabase.channel('campaigns_realtime').on('postgres_changes', { event: '*', schema: 'public', table: 'campaigns' }, () => callback()).subscribe();
  } catch (error) {
    console.error('Campaign subscription failed:', error);
    return { unsubscribe: () => {} };
  }
};

export const fetchCampaigns = async (): Promise<Cause[]> => {
  try {
    const { data, error } = await supabase.from('campaigns').select('*').order('created_at', { ascending: true });
    if (error) throw error;
    return (data || []).map((item: any) => ({
      id: item.id.toString(),
      title: item.title,
      description: item.description,
      imageUrl: item.image_url || 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=800',
      isUrgent: item.is_urgent
    }));
  } catch (error) {
    handleError(error, 'fetchCampaigns');
    return [];
  }
};

/**
 * Adds a new campaign to the database.
 */
export const addCampaign = async (campaign: { title: string; description: string; imageUrl: string }) => {
  try {
    const { error } = await supabase
      .from('campaigns')
      .insert([{
        title: campaign.title,
        description: campaign.description,
        image_url: campaign.imageUrl,
        is_urgent: false
      }]);
    if (error) throw error;
    return true;
  } catch (error) {
    throw handleError(error, 'addCampaign');
  }
};

/**
 * Deletes a campaign from the database by ID.
 */
export const deleteCampaign = async (id: string) => {
  try {
    const { error } = await supabase
      .from('campaigns')
      .delete()
      .eq('id', id);
    if (error) throw error;
    return true;
  } catch (error) {
    throw handleError(error, 'deleteCampaign');
  }
};

/**
 * Uploads an image to Supabase storage 'assets' bucket.
 */
export const uploadAssetImage = async (file: File) => {
  try {
    const fileExt = file.name.split('.').pop();
    const fileName = `${Math.random()}-${Date.now()}.${fileExt}`;
    const filePath = `${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from('assets')
      .upload(filePath, file);

    if (uploadError) throw uploadError;

    const { data } = supabase.storage.from('assets').getPublicUrl(filePath);
    return data.publicUrl;
  } catch (error) {
    throw handleError(error, 'uploadAssetImage');
  }
};

export const fetchProjectVideos = async (slug: string) => {
  try {
    const { data, error } = await supabase
      .from('project_videos')
      .select('*')
      .eq('project_slug', slug)
      .eq('is_active', true)
      .order('sort_order', { ascending: true });

    if (error) throw error;
    return data || [];
  } catch (error) {
    handleError(error, `fetchProjectVideos(${slug})`);
    return [];
  }
};
