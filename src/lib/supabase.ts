/**
 * Supabase client placeholder — Phase 1 keeps all state on the device.
 *
 * Later phases add the `@supabase/supabase-js` dependency and replace the body
 * of `getSupabaseClient()` with `createClient(url, anonKey, ...)`. Only this
 * module should know about the Supabase SDK, so callers (state/store sync,
 * account screens) can be wired once and stay unchanged.
 *
 * Environment variables (add them in the deployment settings, never in git):
 *   VITE_SUPABASE_URL
 *   VITE_SUPABASE_ANON_KEY
 */
export interface SupabaseConfig {
  url: string;
  anonKey: string;
}

export function getSupabaseConfig(): SupabaseConfig | null {
  const url = import.meta.env.VITE_SUPABASE_URL;
  const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
  if (typeof url !== 'string' || typeof anonKey !== 'string' || !url || !anonKey) return null;
  return { url, anonKey };
}

/** Always false until accounts are wired in a later phase. */
export const isSupabaseReady = false;
