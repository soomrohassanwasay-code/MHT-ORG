
import { createClient } from '@supabase/supabase-js';

// Supabase Project Credentials
const supabaseUrl = 'https://oqouxbivuboqvrhswrrw.supabase.co';
const supabaseKey = 'sb_publishable_SBa4Xj_YD0EYRikcqQRf8g_iFD76uHn';

/**
 * PRODUCTION-GRADE DB CLIENT:
 * Initializing the Supabase client for frontend interaction.
 * This client allows for real-time updates and secure data fetching.
 */
export const supabase = createClient(supabaseUrl, supabaseKey);
