import "server-only";
import { SUPABASE_KEY, SUPABASE_URL, supabaseConfigured } from "./supabase/env";
import { googleAuthEnabled } from "./site";

/** Which sign-in providers are switched on in Supabase (checked every 5 minutes). Google can be forced on by env. */
export async function providersReady(): Promise<{ google: boolean; apple: boolean }> {
  const off = { google: googleAuthEnabled, apple: false };
  if (!supabaseConfigured) return off;
  try {
    const res = await fetch(`${SUPABASE_URL}/auth/v1/settings`, { headers: { apikey: SUPABASE_KEY }, next: { revalidate: 300 } });
    if (!res.ok) return off;
    const json = (await res.json()) as { external?: { google?: boolean; apple?: boolean } };
    return { google: googleAuthEnabled || json.external?.google === true, apple: json.external?.apple === true };
  } catch {
    return off;
  }
}
