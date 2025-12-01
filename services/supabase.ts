import { createClient } from '@supabase/supabase-js';

// NOTE: In a real environment, these would come from process.env
// For this demo, we handle the case where keys might be missing by falling back to mock mode in authService.
const SUPABASE_URL = process.env.REACT_APP_SUPABASE_URL || 'https://xyzcompany.supabase.co';
const SUPABASE_ANON_KEY = process.env.REACT_APP_SUPABASE_ANON_KEY || 'public-anon-key';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
