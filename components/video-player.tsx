"use client";
import { useEffect, useRef } from "react";

/** HTML5 player. Plays MP4 directly and HLS (.m3u8) via native support or hls.js. */
export function VideoPlayer({ src, poster, title }: { src: string; poster?: string | null; title: string }) {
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

  return (
    <video
      ref={ref}
      controls
      playsInline
      preload="metadata"
      poster={poster ?? undefined}
      controlsList="nodownload"
      onContextMenu={(e) => e.preventDefault()}
      aria-label={title}
      className="aspect-video w-full rounded-2xl bg-black"
    />
  );
}
