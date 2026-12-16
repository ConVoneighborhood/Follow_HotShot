import "server-only";
import { createPublicClient } from "@/lib/supabase/server";

export type Category = "vlog" | "travel" | "animation" | "music" | "behind_the_scenes" | "live_replay";

export type Video = {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  category: Category;
  tier: "free" | "member";
  thumbnail_url: string | null;
  duration_seconds: number | null;
  published_at: string | null;
};

export type LiveEvent = {
  id: string;
  title: string;
  description: string | null;
  starts_at: string;
  ends_at: string | null;
  tier: "free" | "member";
  platforms: string[];
};

export type Product = {
  id: string;
  name: string;
  description: string | null;
  price_cents: number | null;
  image_url: string | null;
  buy_url: string | null;
};

const VIDEO_COLS = "id, slug, title, description, category, tier, thumbnail_url, duration_seconds, published_at";

export async function getVideos(category?: Category, limit = 24): Promise<Video[]> {
  const db = createPublicClient();
  if (!db) return [];
  let q = db.from("videos").select(VIDEO_COLS).order("published_at", { ascending: false }).limit(limit);
  if (category) q = q.eq("category", category);
  const { data, error } = await q;
  if (error) console.error("getVideos", error.message);
  return (data as Video[]) ?? [];
}

export async function getUpcomingLive(limit = 20): Promise<LiveEvent[]> {
  const db = createPublicClient();
  if (!db) return [];
  const since = new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString();
  const { data, error } = await db
    .from("live_events")
    .select("id, title, description, starts_at, ends_at, tier, platforms")
    .gte("starts_at", since)
    .order("starts_at")
    .limit(limit);
  if (error) console.error("getUpcomingLive", error.message);
  return (data as LiveEvent[]) ?? [];
}

export async function getProducts(): Promise<Product[]> {
  const db = createPublicClient();
  if (!db) return [];
  const { data, error } = await db
    .from("products")
    .select("id, name, description, price_cents, image_url, buy_url")
    .order("sort_order");
  if (error) console.error("getProducts", error.message);
  return (data as Product[]) ?? [];
}

export const categories: Record<
  "vlogs" | "travel" | "animation" | "music",
  { category: Category; title: string; blurb: string }
> = {
  vlogs: {
    category: "vlog",
    title: "Vlogs",
    blurb: "Day-to-day with Follow Hotshot. Free clips here; full episodes for Members.",
  },
  travel: {
    category: "travel",
    title: "Travel",
    blurb: "Trips, cities and the people met along the way. Full series for Members.",
  },
  animation: {
    category: "animation",
    title: "Animation",
    blurb: "Original animated shorts and series.",
  },
  music: {
    category: "music",
    title: "Music",
    blurb: "Tracks, videos and sessions.",
  },
};
