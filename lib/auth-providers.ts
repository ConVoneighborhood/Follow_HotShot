import "server-only";
import { SUPABASE_KEY, SUPABASE_URL, supabaseConfigured } from "./supabase/env";
import { googleAuthEnabled } from "./site";

/** True once the Google provider is switched on in Supabase (checked every 5 minutes), or forced on by env. */
export async function googleReady(): Promise<boolean> {
  if (googleAuthEnabled) return true;
  if (!supabaseConfigured) return false;
  try {
    const res = await fetch(`${SUPABASE_URL}/auth/v1/settings`, { headers: { apikey: SUPABASE_KEY }, next: { revalidate: 300 } });
    if (!res.ok) return false;
    const json = (await res.json()) as { external?: { google?: boolean } };
    return json.external?.google === true;
  } catch {
    return false;
  }
}
