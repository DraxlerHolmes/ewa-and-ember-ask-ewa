import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Creates a server-side read-only Supabase client using environment variables.
 * Throws a descriptive error when required configuration is missing.
 */
export function getServerSupabaseClient(): SupabaseClient {
  const url =
    process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey =
    process.env.SUPABASE_ANON_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    throw new Error(
      "Missing Supabase environment variables (SUPABASE_URL and SUPABASE_ANON_KEY)."
    );
  }

  return createClient(url, anonKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}
