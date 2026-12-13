import { createClient } from '@supabase/supabase-js';

// these come from .env and must start with EXPO_PUBLIC_ to reach the app
const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.EXPO_PUBLIC_SUPABASE_KEY;

// the screens check this before fetching
export const isSupabaseReady = Boolean(supabaseUrl && supabaseKey);

export const configErrorMessage =
  'Supabase is not set up. Copy .env.example to .env, fill in EXPO_PUBLIC_SUPABASE_URL and ' +
  'EXPO_PUBLIC_SUPABASE_KEY, then start the server again.';

// the fallback values stop createClient from throwing when .env is missing,
// so a missing setup shows a message instead of a red screen
export const supabase = createClient(
  supabaseUrl ?? 'https://not-configured.supabase.co',
  supabaseKey ?? 'not-configured',
  {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  },
);
