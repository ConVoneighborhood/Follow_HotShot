"use client";
import { useEffect, useRef } from "react";

/** HTML5 player. Plays MP4 directly and HLS (.m3u8) via native support or hls.js. Optionally reports progress. */
export function VideoPlayer({
  src, poster, title, startAt = 0, autoPlay = false, onProgress,
}: {
  src: string; poster?: string | null; title: string; startAt?: number; autoPlay?: boolean;
  onProgress?: (position: number, duration: number) => void;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const isHls = /\.m3u8(\?|$)/i.test(src);
    if (!isHls || video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = src;
      return;
    }
    let hls: { destroy(): void } | undefined;
    import("hls.js").then(({ default: Hls }) => {
      if (!Hls.isSupported()) return;
      const h = new Hls();
      h.loadSource(src);
      h.attachMedia(video);
      hls = h;
    });
    return () => hls?.destroy();
  }, [src]);

  // Resume where they left off, and save progress every 15s and on pause/leave.
  useEffect(() => {
    const video = ref.current;
    if (!video || !onProgress) return;
    let last = 0;
    const report = () => {
      if (video.currentTime > 1) onProgress(video.currentTime, video.duration);
    };
    const onTime = () => {
      if (Math.abs(video.currentTime - last) >= 15) { last = video.currentTime; report(); }
    };
    const onMeta = () => {
      if (startAt > 5 && (!video.duration || startAt < video.duration - 10)) video.currentTime = startAt;
    };
    video.addEventListener("loadedmetadata", onMeta);
    video.addEventListener("timeupdate", onTime);
    video.addEventListener("pause", report);
    window.addEventListener("pagehide", report);
    return () => {
      report();
      video.removeEventListener("loadedmetadata", onMeta);
      video.removeEventListener("timeupdate", onTime);
      video.removeEventListener("pause", report);
      window.removeEventListener("pagehide", report);
    };
  }, [onProgress, startAt]);

  return (
    <video
      ref={ref}
      controls
      playsInline
      autoPlay={autoPlay}
      preload="metadata"
      poster={poster ?? undefined}
      controlsList="nodownload"
      onContextMenu={(e) => e.preventDefault()}
      aria-label={title}
      className="aspect-video w-full rounded-xl bg-black"
    />
  );
}
