import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import Logo from '../components/Logo';
import OptimizedImage from '../components/OptimizedImage';
import { 
  fetchAllAssets, 
  updateSiteAsset, 
  fetchSiteAsset,
  addCampaign, 
  deleteCampaign,
  fetchCampaigns,
  uploadAssetImage
} from '../services/imageService';
import { extractYoutubeId, getYoutubeThumbnail, isValidYoutubeUrl } from '../utils/youtube';

interface Application { id: number; full_name: string; contact_number: string; category: string; status: string; created_at: string; address: string; reason: string; }
interface SiteAsset { id: number; asset_key: string; asset_label: string; url: string; }
interface Campaign { id: string; title: string; description: string; imageUrl: string; isUrgent: boolean; }
interface ProjectVideo { id: number; title: string; description: string; youtube_url: string; embed_url: string; project_slug: string; is_active: boolean; }

const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'donations' | 'requests' | 'settings' | 'campaigns' | 'videos'>('campaigns');
  const [loading, setLoading] = useState(true);
  const [isAuthorized, setIsAuthorized] = useState<boolean | null>(null);
  const [applications, setApplications] = useState<Application[]>([]);
  const [appsLoading, setAppsLoading] = useState(false);
  const [siteAssets, setSiteAssets] = useState<SiteAsset[]>([]);
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [projectVideos, setProjectVideos] = useState<ProjectVideo[]>([]);
  const [saveLoading, setSaveLoading] = useState<string | null>(null);
  
  // Featured Home Campaign States
  const [showFeaturedOnHome, setShowFeaturedOnHome] = useState(true);
  const [featuredTitle, setFeaturedTitle] = useState('');
  const [featuredDesc, setFeaturedDesc] = useState('');
  const [featuredImg, setFeaturedImg] = useState('');

  // Form States for list items
  const [newCampaign, setNewCampaign] = useState({ title: '', description: '', imageUrl: '' });
  const [newVideo, setNewVideo] = useState({ title: '', youtube_url: '', project_slug: 'ramadan', description: '' });

  const navigate = useNavigate();
  
  useEffect(() => {
    checkAuth();
  }, [navigate]);

  const checkAuth = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) { navigate('/admin/login'); return; }

    const { data: adminData, error: adminError } = await supabase
      .from('authorized_admins')
      .select('status')
      .eq('admin_id', session.user.email)
      .eq('status', 'active')
      .maybeSingle();

    if (adminError || !adminData) {
      setIsAuthorized(false);
      setLoading(false);
    } else {
      setIsAuthorized(true);
      setLoading(false);
      fetchData();
      setupSubscriptions();
    }
  };

  const setupSubscriptions = () => {
    const channel = supabase.channel('dashboard-sync')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'applications' }, () => fetchApplications())
      .on('postgres_changes', { event: '*', schema: 'public', table: 'site_assets' }, () => fetchAssets())
      .on('postgres_changes', { event: '*', schema: 'public', table: 'campaigns' }, () => loadCampaigns())
      .on('postgres_changes', { event: '*', schema: 'public', table: 'project_videos' }, () => fetchVideos())
      .subscribe();
    return () => { supabase.removeChannel(channel); };
  };

  const fetchData = async () => {
    setAppsLoading(true);
    await Promise.all([
      fetchApplications(), 
      fetchAssets(), 
      loadCampaigns(), 
      fetchVideos(), 
      fetchFeaturedDetails()
    ]);
    setAppsLoading(false);
  };

  const fetchFeaturedDetails = async () => {
    const [vis, title, desc, img] = await Promise.all([
      fetchSiteAsset('show_featured_section', 'true'),
      fetchSiteAsset('featured_campaign_title', 'Emergency Relief Drive'),
      fetchSiteAsset('featured_campaign_desc', 'Join us in providing essential aid to those affected by recent events.'),
      fetchSiteAsset('featured_campaign_img', '')
    ]);
    setShowFeaturedOnHome(vis === 'true');
    setFeaturedTitle(title);
    setFeaturedDesc(desc);
    setFeaturedImg(img);
  };

  const fetchApplications = async () => {
    const { data } = await supabase.from('applications').select('*').order('created_at', { ascending: false });
    setApplications(data || []);
  };

  const fetchAssets = async () => {
    try { const assets = await fetchAllAssets(); setSiteAssets(assets); } catch (e) { console.error(e); }
  };

  const loadCampaigns = async () => {
    const data = await fetchCampaigns();
    setCampaigns(data || []);
  };

  const fetchVideos = async () => {
    const { data } = await supabase.from('project_videos').select('*').order('created_at', { ascending: false });
    setProjectVideos(data || []);
  };

  const convertToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = error => reject(error);
    });
  };

  const handleFeaturedToggle = async () => {
    const newVal = !showFeaturedOnHome;
    setShowFeaturedOnHome(newVal);
    await updateSiteAsset('show_featured_section', newVal.toString());
  };

  const handleFeaturedSave = async () => {
    setSaveLoading('featured');
    await Promise.all([
      updateSiteAsset('featured_campaign_title', featuredTitle),
      updateSiteAsset('featured_campaign_desc', featuredDesc),
      updateSiteAsset('featured_campaign_img', featuredImg)
    ]);
    setSaveLoading(null);
  };

  const handleFeaturedImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const base64 = await convertToBase64(file);
    setFeaturedImg(base64);
  };

  const handleAddStandardCampaign = async () => {
    if (!newCampaign.title || !newCampaign.imageUrl) {
      alert("Title and Image are required for a new cause.");
      return;
    }
    setSaveLoading('add-standard');
    await addCampaign(newCampaign);
    setNewCampaign({ title: '', description: '', imageUrl: '' });
    await loadCampaigns();
    setSaveLoading(null);
  };

  const handleUpdateStandardCampaign = async (id: string, updates: Partial<Campaign>) => {
    setSaveLoading(`update-${id}`);
    const { error } = await supabase
      .from('campaigns')
      .update({
        title: updates.title,
        description: updates.description,
        image_url: updates.imageUrl
      })
      .eq('id', id);
    
    if (error) alert(error.message);
    else await loadCampaigns();
    setSaveLoading(null);
  };

  const handleFileUploadForStandard = async (e: React.ChangeEvent<HTMLInputElement>, id?: string) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const base64 = await convertToBase64(file);
    if (id) {
      handleUpdateStandardCampaign(id, { imageUrl: base64 });
    } else {
      setNewCampaign(prev => ({ ...prev, imageUrl: base64 }));
    }
  };

  const handleAddVideo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidYoutubeUrl(newVideo.youtube_url)) { alert("Invalid YouTube URL"); return; }
    setSaveLoading('add-video');
    const videoId = extractYoutubeId(newVideo.youtube_url);
    const { error } = await supabase.from('project_videos').insert([{
      ...newVideo,
      embed_url: `https://www.youtube.com/watch?v=${videoId}`
    }]);
    if (error) alert(error.message); else {
      setNewVideo({ title: '', youtube_url: '', project_slug: 'ramadan', description: '' });
      await fetchVideos();
    }
    setSaveLoading(null);
  };

  const handleLogout = async () => { await supabase.auth.signOut(); navigate('/admin/login'); };

  const renderAssetInput = (key: string, label: string) => {
    const asset = siteAssets.find(a => a.asset_key === key);
    return (
      <div className="flex flex-col sm:flex-row items-start sm:items-center py-4 px-6 border-b border-gray-100 last:border-0 group hover:bg-gray-50 transition-colors">
        <label className="text-[9px] font-black uppercase text-gray-400 tracking-widest w-full sm:w-1/3 mb-1 sm:mb-0">
          {label}
        </label>
        <div className="w-full sm:w-2/3 flex items-center gap-3">
          <input 
            type="text" 
            defaultValue={asset?.url || ''} 
            onBlur={async (e) => {
              setSaveLoading(key);
              await updateSiteAsset(key, e.target.value);
              setSaveLoading(null);
            }}
            className="flex-grow bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs font-bold focus:border-[#f16e22] outline-none transition-all" 
            placeholder={`Enter ${label}`}
          />
          {saveLoading === key ? (
            <i className="fa-solid fa-spinner animate-spin text-[#f16e22] text-xs"></i>
          ) : (
             <i className="fa-solid fa-check text-green-400 text-[10px] opacity-0 group-hover:opacity-100 transition-opacity"></i>
          )}
        </div>
      </div>
    );
  };

  const renderImageUploadAsset = (key: string, label: string) => {
    const asset = siteAssets.find(a => a.asset_key === key);
    return (
      <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100 hover:shadow-md transition-all">
        <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest block mb-4">{label}</label>
        <div className="space-y-4">
          <div className="aspect-video w-full bg-gray-50 rounded-2xl overflow-hidden border border-gray-100 flex items-center justify-center group relative">
            {asset?.url ? (
              <>
                <OptimizedImage src={asset.url} alt={label} aspectRatio="video" className="w-full h-full" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                   <p className="text-white text-[10px] font-black uppercase tracking-widest">Active Visual</p>
                </div>
              </>
            ) : (
              <i className="fa-solid fa-image text-gray-200 text-4xl"></i>
            )}
            {saveLoading === key && (
              <div className="absolute inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center">
                <i className="fa-solid fa-spinner animate-spin text-[#f16e22] text-2xl"></i>
              </div>
            )}
          </div>
          <div className="flex flex-col gap-2">
            <input 
              type="file" 
              accept="image/*"
              onChange={async (e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                try {
                  setSaveLoading(key);
                  const base64 = await convertToBase64(file);
                  await updateSiteAsset(key, base64);
                  await fetchAssets();
                } catch (e: any) {
                  alert(e.message);
                } finally {
                  setSaveLoading(null);
                }
              }}
              className="text-[10px] font-bold text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-[10px] file:font-black file:bg-orange-50 file:text-[#f16e22] hover:file:bg-orange-100 cursor-pointer"
            />
          </div>
        </div>
      </div>
    );
  };

  const renderBankCard = (title: string, color: string, keys: {key: string, label: string}[]) => (
    <div className="bg-white rounded-[2.5rem] shadow-xl overflow-hidden border border-gray-100 h-full flex flex-col">
      <div className="py-5 px-8 text-center text-white font-black text-xs uppercase tracking-widest" style={{ backgroundColor: color }}>
        {title} DETAILS
      </div>
      <div className="flex-grow p-4">
        {keys.map(k => renderAssetInput(k.key, k.label))}
      </div>
    </div>
  );

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-[#1a2e3b]">
      <div className="flex flex-col items-center gap-6">
        <div className="w-16 h-16 border-4 border-[#f16e22] border-t-transparent rounded-full animate-spin"></div>
        <p className="text-white font-black uppercase tracking-[0.3em] text-[10px]">Staff Access Verified</p>
      </div>
    </div>
  );

  if (isAuthorized === false) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="max-w-md w-full bg-white rounded-[2.5rem] shadow-2xl p-12 text-center border border-red-100">
        <div className="w-20 h-20 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <i className="fa-solid fa-lock text-3xl"></i>
        </div>
        <h1 className="text-2xl font-black text-[#1a2e3b] mb-4">Unauthorized</h1>
        <p className="text-gray-500 mb-8 text-sm">Access denied to restricted staff portal.</p>
        <button onClick={handleLogout} className="w-full bg-[#1a2e3b] text-white py-4 rounded-xl font-black uppercase tracking-widest hover:bg-black transition-colors">Sign Out</button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      <aside className="w-full md:w-72 bg-[#1a2e3b] text-white flex flex-col md:fixed md:inset-y-0 shadow-2xl z-50">
        <div className="p-8 border-b border-white/5">
          <Link to="/" className="hover:opacity-80 transition-opacity block">
            <Logo variant="white" className="h-10" showText={true} />
          </Link>
        </div>
        <nav className="flex-grow p-6 space-y-2">
          {[
            { id: 'requests', icon: 'fa-solid fa-envelope-open-text', label: 'Applications' },
            { id: 'campaigns', icon: 'fa-solid fa-layer-group', label: 'Impact Causes' },
            { id: 'videos', icon: 'fa-solid fa-play', label: 'Video Manager' },
            { id: 'donations', icon: 'fa-solid fa-university', label: 'Bank Settings' },
            { id: 'settings', icon: 'fa-solid fa-gear', label: 'Global Assets' },
          ].map((tab) => (
            <button 
              key={tab.id} 
              onClick={() => setActiveTab(tab.id as any)} 
              className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all ${
                activeTab === tab.id ? 'bg-[#f16e22] text-white shadow-xl translate-x-1' : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <i className={`${tab.icon} w-5 text-base`}></i> {tab.label}
            </button>
          ))}
        </nav>
        <div className="p-6 border-t border-white/5 bg-black/20">
          <Link to="/" className="w-full mb-2 flex items-center gap-4 px-5 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest text-orange-400 hover:bg-orange-50/10 transition-all">
            <i className="fa-solid fa-house w-5 text-base"></i> View Site
          </Link>
          <button onClick={handleLogout} className="w-full flex items-center gap-4 px-5 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest text-red-400 hover:bg-red-50/10 transition-all">
            <i className="fa-solid fa-sign-out-alt w-5 text-base"></i> Logout
          </button>
        </div>
      </aside>

      <main className="flex-grow md:ml-72 p-6 md:p-12 lg:p-16">
        <header className="mb-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
           <div>
              <h1 className="text-4xl font-black text-[#1a2e3b] tracking-tight">
                {activeTab === 'campaigns' ? 'Campaigns Manager' : 
                 activeTab === 'requests' ? 'Applicant Registry' : 
                 activeTab === 'videos' ? 'Video Manager' : 
                 activeTab === 'donations' ? 'Bank Management' : 'Visual Identity'}
              </h1>
              <p className="text-[10px] font-black uppercase text-gray-400 tracking-[0.2em] mt-1">PORTAL MANAGEMENT</p>
           </div>
           <Link to="/" className="bg-white border-2 border-gray-100 px-8 py-3 rounded-2xl text-[11px] font-black uppercase text-[#1a2e3b] hover:bg-[#f16e22] hover:border-[#f16e22] hover:text-white transition-all flex items-center gap-3 shadow-sm group">
            <i className="fa-solid fa-arrow-left group-hover:-translate-x-1 transition-transform"></i> 
            Return to Website
          </Link>
        </header>

        {activeTab === 'campaigns' && (
          <div className="space-y-12">
            <div className="bg-white rounded-[2.5rem] shadow-xl p-10 md:p-12 border border-gray-100 relative group transition-all">
               <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-10">
                  <div className="flex items-center gap-5">
                     <div className="w-12 h-12 bg-gray-100 rounded-2xl flex items-center justify-center text-gray-400">
                        <i className="fa-solid fa-star text-lg"></i>
                     </div>
                     <div>
                        <h2 className="text-xl font-black text-[#1a2e3b]">Featured Homepage Campaign</h2>
                        <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest">{showFeaturedOnHome ? 'CURRENTLY VISIBLE' : 'CURRENTLY HIDDEN'}</p>
                     </div>
                  </div>
                  <div className="flex items-center gap-4">
                     <button 
                       onClick={handleFeaturedSave}
                       disabled={saveLoading === 'featured'}
                       className="px-6 py-3 bg-[#1a2e3b] text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-black transition-all disabled:opacity-50"
                     >
                       {saveLoading === 'featured' ? <i className="fa-spin fa-solid fa-spinner"></i> : 'SAVE CHANGES'}
                     </button>
                     <button 
                       onClick={handleFeaturedToggle}
                       className={`px-8 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${showFeaturedOnHome ? 'bg-[#f16e22] text-white shadow-lg' : 'bg-gray-100 text-gray-400'}`}
                     >
                       {showFeaturedOnHome ? 'SHOW ON HOME' : 'HIDDEN FROM HOME'}
                     </button>
                  </div>
               </div>

               <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                  <div className="space-y-8">
                     <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">FEATURED TITLE</label>
                        <input 
                           value={featuredTitle}
                           onChange={e => setFeaturedTitle(e.target.value)}
                           className="w-full bg-gray-50 border border-gray-100 rounded-xl px-5 py-4 text-sm font-bold text-[#1a2e3b] focus:bg-white focus:border-[#f16e22] outline-none transition-all"
                           placeholder="Enter prominent title..."
                        />
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">CAMPAIGN IMAGE</label>
                        <div className="relative aspect-video rounded-[1.5rem] overflow-hidden border border-gray-100 bg-gray-50 group/img">
                           {featuredImg ? (
                              <img src={featuredImg} className="w-full h-full object-cover" />
                           ) : (
                              <div className="w-full h-full flex flex-col items-center justify-center text-gray-300">
                                 <i className="fa-solid fa-image text-4xl mb-3"></i>
                                 <p className="text-[10px] font-black uppercase tracking-widest">No Image Uploaded</p>
                              </div>
                           )}
                           <label className="absolute inset-0 bg-black/40 opacity-0 group-hover/img:opacity-100 transition-opacity flex flex-col items-center justify-center text-white cursor-pointer backdrop-blur-sm">
                              <i className="fa-solid fa-upload text-xl mb-2"></i>
                              <span className="text-[10px] font-black uppercase tracking-widest">REPLACE IMAGE</span>
                              <input type="file" accept="image/*" className="hidden" onChange={handleFeaturedImageUpload} />
                           </label>
                        </div>
                        <p className="text-[9px] text-gray-400 font-bold text-center mt-2 italic">Images are stored in secure 64-bit format.</p>
                     </div>
                  </div>
                  <div className="space-y-2 flex flex-col">
                     <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">SECTION DESCRIPTION</label>
                     <textarea 
                        value={featuredDesc}
                        onChange={e => setFeaturedDesc(e.target.value)}
                        className="w-full flex-grow bg-gray-50 border border-gray-100 rounded-xl px-5 py-4 text-sm font-bold text-[#1a2e3b] focus:bg-white focus:border-[#f16e22] outline-none transition-all resize-none min-h-[200px]"
                        placeholder="Describe the urgent impact of this campaign..."
                     />
                  </div>
               </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
               <div className="bg-white rounded-[2.5rem] shadow-xl overflow-hidden border border-dashed border-gray-200 p-8 flex flex-col group hover:border-[#f16e22] transition-all">
                  <div className="relative aspect-video rounded-3xl overflow-hidden bg-gray-50 mb-8 border border-gray-100 flex items-center justify-center group/add">
                     {newCampaign.imageUrl ? (
                        <img src={newCampaign.imageUrl} className="w-full h-full object-cover" />
                     ) : (
                        <i className="fa-solid fa-cloud-upload text-gray-200 text-5xl"></i>
                     )}
                     <label className="absolute inset-0 bg-black/40 opacity-0 group-hover/add:opacity-100 transition-opacity flex flex-col items-center justify-center text-white cursor-pointer backdrop-blur-sm">
                        <i className="fa-solid fa-plus text-xl mb-2"></i>
                        <span className="text-[10px] font-black uppercase tracking-widest">UPLOAD NEW IMAGE</span>
                        <input type="file" accept="image/*" className="hidden" onChange={e => handleFileUploadForStandard(e)} />
                     </label>
                  </div>
                  <input 
                    value={newCampaign.title}
                    onChange={e => setNewCampaign({...newCampaign, title: e.target.value})}
                    className="w-full bg-gray-50 border-none rounded-xl px-5 py-4 text-sm font-black text-[#1a2e3b] mb-4 outline-none focus:bg-orange-50 transition-all"
                    placeholder="New Cause Title"
                  />
                  <textarea 
                    value={newCampaign.description}
                    onChange={e => setNewCampaign({...newCampaign, description: e.target.value})}
                    rows={2}
                    className="w-full bg-gray-50 border-none rounded-xl px-5 py-4 text-xs font-bold text-gray-500 mb-6 outline-none focus:bg-orange-50 transition-all resize-none"
                    placeholder="Brief narrative..."
                  />
                  <button 
                    onClick={handleAddStandardCampaign}
                    disabled={saveLoading === 'add-standard'}
                    className="w-full py-4 bg-[#f16e22] text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:shadow-lg transition-all disabled:opacity-50"
                  >
                    {saveLoading === 'add-standard' ? <i className="fa-solid fa-spinner fa-spin"></i> : 'CREATE NEW CAUSE'}
                  </button>
               </div>

               {campaigns.map(camp => (
                  <div key={camp.id} className="bg-white rounded-[2.5rem] shadow-xl overflow-hidden border border-gray-100 p-8 group flex flex-col">
                     <div className="relative aspect-video rounded-3xl overflow-hidden bg-gray-50 mb-8 border border-gray-100">
                        <img src={camp.imageUrl} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                        <label className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white cursor-pointer backdrop-blur-sm">
                           <i className="fa-solid fa-camera-rotate text-xl mb-2"></i>
                           <span className="text-[10px] font-black uppercase tracking-widest">UPLOAD NEW IMAGE</span>
                           <input type="file" accept="image/*" className="hidden" onChange={e => handleFileUploadForStandard(e, camp.id)} />
                        </label>
                     </div>
                     
                     <div className="space-y-4 flex-grow">
                        <div className="relative">
                           <input 
                              defaultValue={camp.title}
                              onBlur={e => handleUpdateStandardCampaign(camp.id, { title: e.target.value })}
                              className="w-full bg-gray-50 border-none rounded-xl px-5 py-4 text-sm font-black text-[#1a2e3b] focus:bg-white transition-all outline-none"
                           />
                           {saveLoading === `update-${camp.id}` && <i className="fa-solid fa-spinner fa-spin absolute right-5 top-1/2 -translate-y-1/2 text-orange-400"></i>}
                        </div>
                        <textarea 
                           defaultValue={camp.description}
                           onBlur={e => handleUpdateStandardCampaign(camp.id, { description: e.target.value })}
                           className="w-full bg-gray-50 border-none rounded-xl px-5 py-4 text-xs font-bold text-gray-400 focus:bg-white transition-all outline-none resize-none"
                           rows={3}
                        />
                     </div>

                     <div className="mt-8 flex justify-end gap-3">
                        <button 
                          onClick={async () => { if(window.confirm("Permanently delete?")) { await deleteCampaign(camp.id); loadCampaigns(); } }}
                          className="w-12 h-12 rounded-xl flex items-center justify-center text-red-200 hover:bg-red-50 hover:text-red-500 transition-all"
                        >
                           <i className="fa-solid fa-trash-can"></i>
                        </button>
                     </div>
                  </div>
               ))}
            </div>
          </div>
        )}

        {activeTab === 'requests' && (
           <div className="bg-white rounded-[2.5rem] shadow-xl p-8 border border-gray-100">
              <h2 className="text-xl font-black text-[#1a2e3b] mb-8">Applicant Registry</h2>
              <table className="w-full text-left">
                <thead>
                  <tr className="text-[10px] font-black uppercase text-gray-400 tracking-widest border-b border-gray-50">
                    <th className="py-4 px-4">Applicant</th><th className="py-4 px-4">Category</th><th className="py-4 px-4">Status</th><th className="py-4 px-4 text-right">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                   {applications.map(app => (
                     <tr key={app.id} className="text-sm">
                       <td className="py-5 px-4 font-bold">{app.full_name}</td>
                       <td className="py-5 px-4 text-[#f16e22] font-black text-[10px] uppercase tracking-widest">{app.category}</td>
                       <td className="py-5 px-4"><span className="px-2 py-1 bg-yellow-50 text-yellow-600 rounded-lg text-[9px] font-black uppercase">{app.status}</span></td>
                       <td className="py-5 px-4 text-right text-gray-400">{new Date(app.created_at).toLocaleDateString()}</td>
                     </tr>
                   ))}
                </tbody>
              </table>
           </div>
        )}

        {activeTab === 'donations' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
             {renderBankCard('Sadqa Account', '#f16e22', [
               { key: 'bank_sadqa_name', label: 'Bank Name' },
               { key: 'bank_sadqa_iban', label: 'IBAN Number' },
               { key: 'bank_sadqa_acc', label: 'Account No' },
               { key: 'bank_sadqa_title', label: 'Account Title' },
               { key: 'bank_sadqa_branch', label: 'Branch Name' },
               { key: 'bank_sadqa_code', label: 'Branch Code' },
             ])}
             {renderBankCard('Zakat Account', '#1a2e3b', [
               { key: 'bank_zakat_name', label: 'Bank Name' },
               { key: 'bank_zakat_iban', label: 'IBAN Number' },
               { key: 'bank_zakat_acc', label: 'Account No' },
               { key: 'bank_zakat_title', label: 'Account Title' },
               { key: 'bank_zakat_branch', label: 'Branch Name' },
               { key: 'bank_zakat_code', label: 'Branch Code' },
             ])}
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
             <div className="lg:col-span-full">{renderImageUploadAsset('site_logo', 'Organization Logo')}</div>
             {renderImageUploadAsset('hero_slide_1', 'Hero Slide 1')}
             {renderImageUploadAsset('hero_slide_2', 'Hero Slide 2')}
             {renderImageUploadAsset('hero_slide_3', 'Hero Slide 3')}
             {renderImageUploadAsset('hero_slide_4', 'Hero Slide 4')}
          </div>
        )}

        {activeTab === 'videos' && (
          <div className="space-y-12">
            <div className="bg-white rounded-[2.5rem] shadow-xl p-10 border border-gray-100">
              <h3 className="text-xl font-black text-[#1a2e3b] mb-8">Video Manager</h3>
              <form onSubmit={handleAddVideo} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <input required value={newVideo.title} onChange={e => setNewVideo({...newVideo, title: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-5 py-4 text-sm font-bold" placeholder="Video Title" />
                <select value={newVideo.project_slug} onChange={e => setNewVideo({...newVideo, project_slug: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-5 py-4 text-sm font-bold">
                  <option value="ramadan">Ramadan</option>
                  <option value="qurbani">Qurbani</option>
                  <option value="employment">Employment</option>
                  <option value="motorcycle">Motorcycle</option>
                  <option value="marriage">Marriage</option>
                  <option value="masjid">Masjid</option>
                  <option value="community">Community</option>
                  <option value="healthcare">Healthcare</option>
                  <option value="water">Water</option>
                  <option value="education">Education</option>
                </select>
                <input required value={newVideo.youtube_url} onChange={e => setNewVideo({...newVideo, youtube_url: e.target.value})} className="col-span-full w-full bg-gray-50 border border-gray-200 rounded-xl px-5 py-4 text-sm font-bold" placeholder="YouTube URL" />
                <button className="col-span-full bg-[#1a2e3b] text-white py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-[#f16e22] transition-all">Add Video</button>
              </form>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {projectVideos.map(video => (
                <div key={video.id} className="bg-white rounded-[2rem] overflow-hidden shadow-lg group">
                  <OptimizedImage src={getYoutubeThumbnail(video.youtube_url)} alt={video.title} aspectRatio="video" className="w-full" />
                  <div className="p-6">
                    <h4 className="font-black text-[#1a2e3b] text-sm mb-4">{video.title}</h4>
                    <button onClick={async () => { if(!window.confirm("Remove?")) return; await supabase.from('project_videos').delete().eq('id', video.id); fetchVideos(); }} className="w-full py-3 bg-red-50 text-red-400 rounded-xl text-[10px] font-black uppercase tracking-widest">Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;