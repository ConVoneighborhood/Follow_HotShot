import type { Download, VipVideo } from "@/lib/vip";

/**
 * Placeholder titles shown ONLY while the library is empty, so the pages read like the finished product.
 * Each card is marked "Sample" and can't be played. They disappear as soon as real rows exist in Supabase.
 */
const v = (n: number, title: string, collection: string, mins: number, extra: Partial<VipVideo> = {}): VipVideo => ({
  id: `sample-${n}`,
  slug: `sample-${n}`,
  title,
  description: null,
  collection,
  thumbnail_url: null,
  duration_seconds: mins * 60,
  featured: false,
  ppv_price_cents: null,
  published_at: null,
  sample: true,
  ...extra,
});

export const sampleVideos: VipVideo[] = [
  v(1, "Sexy Foreign Women Uncensored", "New on Follow Hotshot", 42, {
    featured: true,
    thumbnail_url: "/brand/push-the-button.jpg",
    description: "Follow Hotshot as he travels the world. Watch from his point of view, uncensored. Only here, on his own platform.",
  }),
  v(2, "After Dark: Lagos", "New on Follow Hotshot", 28),
  v(3, "Room 214", "New on Follow Hotshot", 35, { ppv_price_cents: 999 }),
  v(4, "Miami Heat", "New on Follow Hotshot", 31),
  v(5, "No Cameras Allowed", "New on Follow Hotshot", 24),
  v(6, "Bali Nights", "Travel After Dark", 38),
  v(7, "Tokyo Hotel", "Travel After Dark", 26),
  v(8, "Cape Town Villa", "Travel After Dark", 44, { ppv_price_cents: 1499 }),
  v(9, "Dubai Penthouse", "Travel After Dark", 33),
  v(10, "Behind the Shoot", "Behind the Scenes", 18),
  v(11, "Casting Day", "Behind the Scenes", 22),
  v(12, "Live Replay: Friday Night", "Live Replays", 61),
  v(13, "Live Replay: Q&A", "Live Replays", 47),
];

const d = (n: number, title: string, kind: Download["kind"], access: Download["access"], price: number | null, cover: string | null = null): Download => ({
  id: `sample-d${n}`,
  slug: `sample-d${n}`,
  title,
  description: null,
  kind,
  cover_url: cover,
  file_size_bytes: null,
  access,
  price_cents: price,
  adult: kind === "video",
  sample: true,
});

export const sampleDownloads: Download[] = [
  d(1, "Hotshot Uncut — Episode 1", "video", "vip", null),
  d(2, "Bali Nights (HD)", "video", "vip", 1299),
  d(3, "How To Get Da Draws", "ebook", "member", 999, "/brand/ebook-how-to-get-da-draws.jpg"),
  d(4, "Travel Diaries Vol. 1", "ebook", "member", 1499),
  d(5, "Behind Closed Doors", "ebook", "vip", 1999),
  d(6, "Anhedonia (Album)", "audio", "member", 799, "/brand/album-anhedonia.jpg"),
  d(7, "Wine Ya Body", "audio", "free", 400, "/brand/cover-wine-ya-body.jpg"),
];
