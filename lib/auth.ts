import "server-only";
import { cache } from "react";
import { createClient } from "@/lib/supabase/server";
import { supabaseConfigured } from "@/lib/supabase/env";

export type Profile = {
  id: string;
  display_name: string | null;
  username: string | null;
  role: "user" | "team" | "admin";
  tier: "free" | "member" | "vip";
  tier_expires_at: string | null;
  age_verified_at: string | null;
  created_at: string;
};

export const getUser = cache(async () => {
  if (!supabaseConfigured) return null;
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  return data.user ?? null;
});

export const getProfile = cache(async (): Promise<Profile | null> => {
  const user = await getUser();
  if (!user) return null;
  const supabase = await createClient();
  const { data } = await supabase
    .from("profiles")
    .select("id, display_name, username, role, tier, tier_expires_at, age_verified_at, created_at")
    .eq("id", user.id)
    .single();
  return (data as Profile) ?? null;
});
