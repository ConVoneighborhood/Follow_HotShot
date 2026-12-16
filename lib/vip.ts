import "server-only";
import { adultSectionOpen } from "@/lib/adult";
import { getProfile, getUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";

export type VipVideo = {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  collection: string;
  thumbnail_url: string | null;
  video_url: string | null;
  duration_seconds: number | null;
  featured: boolean;
  published_at: string | null;
};

export type Access =
  | { state: "anonymous" }
  | { state: "not_subscribed" }
  | { state: "closed"; staff: false } // subscribed, but the section isn't open yet
  | { state: "ok"; staff: boolean; preview: boolean };

/** Who may enter the library. RLS in Supabase enforces the same rule on the data itself. */
export async function getAccess(): Promise<Access> {
  const user = await getUser();
  if (!user) return { state: "anonymous" };
  const profile = await getProfile();
  const staff = profile?.role === "admin" || profile?.role === "team";
  const active = !profile?.tier_expires_at || new Date(profile.tier_expires_at) > new Date();
  const vip = profile?.tier === "vip" && active;
  if (staff) return { state: "ok", staff: true, preview: !adultSectionOpen() };
  if (!vip) return { state: "not_subscribed" };
  if (!adultSectionOpen()) return { state: "closed", staff: false };
  return { state: "ok", staff: false, preview: false };
}

const COLS = "id, slug, title, description, collection, thumbnail_url, video_url, duration_seconds, featured, published_at";

export async function getVipVideos(): Promise<VipVideo[]> {
  const supabase = await createClient();
  const { data, error } = await supabase.from("vip_videos").select(COLS).order("published_at", { ascending: false, nullsFirst: false }).limit(500);
  if (error) console.error("getVipVideos", error.message);
  return (data as VipVideo[]) ?? [];
}

export async function getVipVideo(slug: string): Promise<VipVideo | null> {
  const supabase = await createClient();
  const { data } = await supabase.from("vip_videos").select(COLS).eq("slug", slug).maybeSingle();
  return (data as VipVideo) ?? null;
}
