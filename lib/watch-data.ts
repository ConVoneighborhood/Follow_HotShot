import "server-only";
import { cache } from "react";
import { getAccess, getDownloads, getMyListIds, getProgress, getPurchasedDownloadIds, getPurchasedVideoIds, getVipVideos, canWatch, canDownload, type Download, type VipVideo } from "@/lib/vip";
import { sampleDownloads, sampleVideos } from "@/lib/watch-samples";
import { getProfile } from "@/lib/auth";

/** Everything the /watch pages need, loaded once per request. Falls back to marked samples while empty. */
export const getWatchData = cache(async () => {
  const [access, realVideos, myList, progress, purchased, realDownloads, purchasedDl, profile] = await Promise.all([
    getAccess(), getVipVideos(), getMyListIds(), getProgress(), getPurchasedVideoIds(), getDownloads(), getPurchasedDownloadIds(), getProfile(),
  ]);
  const videos: VipVideo[] = realVideos.length ? realVideos : sampleVideos;
  const downloads: Download[] = realDownloads.length ? realDownloads : sampleDownloads;

  const collections: string[] = [];
  for (const v of videos) if (!collections.includes(v.collection)) collections.push(v.collection);

  const playable = (v: VipVideo) => canWatch(access, v, purchased);
  const dlAllowed = new Map<string, boolean>();
  for (const d of downloads) dlAllowed.set(d.id, await canDownload(d, purchasedDl));

  return {
    access, profile, videos, downloads, collections, myList, progress, playable,
    canDl: (d: Download) => dlAllowed.get(d.id) ?? false,
    usingSamples: realVideos.length === 0,
    name: profile?.username ?? profile?.display_name ?? "you",
  };
});

export function formatBytes(n: number | null) {
  if (!n) return null;
  const units = ["B", "KB", "MB", "GB"];
  let i = 0, x = n;
  while (x >= 1024 && i < units.length - 1) { x /= 1024; i++; }
  return `${x.toFixed(x >= 10 || i === 0 ? 0 : 1)} ${units[i]}`;
}
