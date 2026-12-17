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
  duration_seconds: number | null;
  featured: boolean;
  ppv_price_cents: number | null;
  published_at: string | null;
  /** Placeholder shown while the library is empty. */
  sample?: boolean;
};

export type Download = {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  kind: "video" | "ebook" | "audio" | "other";
  cover_url: string | null;
  file_size_bytes: number | null;
  access: "free" | "member" | "vip";
  price_cents: number | null;
  adult: boolean;
  sample?: boolean;
};

export type Access =
  | { state: "anonymous" }
  | { state: "not_subscribed" }
  | { state: "closed"; staff: false } // subscribed, but the section isn't open yet
  | { state: "ok"; staff: boolean; preview: boolean };

/** Who may watch the premium library. Supabase enforces the same rule on the video files themselves. */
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

const COLS = "id, slug, title, description, collection, thumbnail_url, duration_seconds, featured, ppv_price_cents, published_at";

export async function getVipVideos(): Promise<VipVideo[]> {
  if (!(await getUser())) return [];
  const supabase = await createClient();
  const { data, error } = await supabase.from("vip_videos").select(COLS).order("published_at", { ascending: false, nullsFirst: false }).limit(500);
  if (error) console.error("getVipVideos", error.message);
  return (data as VipVideo[]) ?? [];
}

export async function getVipVideo(slug: string): Promise<VipVideo | null> {
  if (!(await getUser())) return null;
  const supabase = await createClient();
  const { data } = await supabase.from("vip_videos").select(COLS).eq("slug", slug).maybeSingle();
  return (data as VipVideo) ?? null;
}

/** The playable file URL, or null when this user isn't entitled (checked in the database). */
export async function getVideoSource(slug: string): Promise<string | null> {
  const supabase = await createClient();
  const { data } = await supabase.rpc("vip_video_source", { p_slug: slug });
  return (data as string | null) ?? null;
}

/** Pay-per-view videos this user bought. */
export async function getPurchasedVideoIds(): Promise<Set<string>> {
  const user = await getUser();
  if (!user) return new Set();
  const supabase = await createClient();
  const { data } = await supabase.from("purchases").select("vip_video_id").eq("user_id", user.id).not("vip_video_id", "is", null);
  return new Set((data ?? []).map((r) => r.vip_video_id as string));
}

/** Whether this user can press play on a video (the database re-checks before handing over the file). */
export function canWatch(access: Access, video: Pick<VipVideo, "id" | "sample">, purchased: Set<string>) {
  if (video.sample) return false;
  if (access.state === "ok") return true;
  return adultSectionOpen() && purchased.has(video.id);
}

export async function getMyListIds(): Promise<Set<string>> {
  const user = await getUser();
  if (!user) return new Set();
  const supabase = await createClient();
  const { data } = await supabase.from("my_list").select("vip_video_id").eq("user_id", user.id);
  return new Set((data ?? []).map((r) => r.vip_video_id as string));
}

export type Progress = { position_seconds: number; duration_seconds: number | null };

export async function getProgress(): Promise<Map<string, Progress & { updated_at: string }>> {
  const user = await getUser();
  if (!user) return new Map();
  const supabase = await createClient();
  const { data } = await supabase
    .from("watch_progress")
    .select("vip_video_id, position_seconds, duration_seconds, updated_at")
    .eq("user_id", user.id)
    .order("updated_at", { ascending: false })
    .limit(50);
  return new Map((data ?? []).map((r) => [r.vip_video_id as string, r as Progress & { updated_at: string }]));
}

export async function getDownloads(): Promise<Download[]> {
  if (!(await getUser())) return [];
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("downloads")
    .select("id, slug, title, description, kind, cover_url, file_size_bytes, access, price_cents, adult")
    .order("published_at", { ascending: false, nullsFirst: false })
    .limit(500);
  if (error) console.error("getDownloads", error.message);
  return (data as Download[]) ?? [];
}

export async function getPurchasedDownloadIds(): Promise<Set<string>> {
  const user = await getUser();
  if (!user) return new Set();
  const supabase = await createClient();
  const { data } = await supabase.from("purchases").select("download_id").eq("user_id", user.id).not("download_id", "is", null);
  return new Set((data ?? []).map((r) => r.download_id as string));
}

const rank = { free: 0, member: 1, vip: 2 } as const;
export async function canDownload(d: Download, purchased: Set<string>) {
  if (d.sample) return false;
  const profile = await getProfile();
  if (!profile) return false;
  if (profile.role === "admin" || profile.role === "team") return true;
  if (d.adult && !adultSectionOpen()) return false;
  const active = !profile.tier_expires_at || new Date(profile.tier_expires_at) > new Date();
  const tier = active ? profile.tier : "free";
  return rank[tier] >= rank[d.access] || purchased.has(d.id);
}
