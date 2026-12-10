import { createClient } from '@supabase/supabase-js'

export function getSupabaseServerClient() {
  const url = process.env.SUPABASE_URL
  const anonKey = process.env.SUPABASE_ANON_KEY

  if (!url || !anonKey) {
    throw new Error(
      'Supabase environment variables are missing. Check that .env.local exists in the project root, contains SUPABASE_URL and SUPABASE_ANON_KEY, and that you restarted the dev server after creating it.'
    )
  }

  return createClient(url, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  })
}
