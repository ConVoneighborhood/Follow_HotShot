"use client";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";

/**
 * Blurred background behind the sign-up wall: a looping video, a cross-fading photo slideshow,
 * or (until media is supplied) slowly drifting warm light.
 */
export function GateBackdrop() {
  const images = site.gateImages;
  const [i, setI] = useState(0);

  useEffect(() => {
    if (site.gateVideo || images.length < 2) return;
    const t = setInterval(() => setI((n) => (n + 1) % images.length), 5000);
    return () => clearInterval(t);
  }, [images.length]);

  const blur = "absolute inset-0 h-full w-full scale-110 object-cover blur-xl brightness-[0.6]";

  return (
    <div className="fixed inset-0 overflow-hidden bg-ink" aria-hidden>
      {site.gateVideo ? (
        <video className={blur} src={site.gateVideo} autoPlay muted loop playsInline preload="auto" />
      ) : images.length > 0 ? (
        images.map((src, n) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={src} src={src} alt="" className={`${blur} transition-opacity duration-[1500ms] ${n === i ? "opacity-100" : "opacity-0"}`} />
        ))
      ) : (
        <div className="absolute inset-0 scale-110 blur-2xl bg-gradient-to-br from-[#3a1d12] via-[#1c0f0a] to-[#2a1610]">
          <div className="gate-drift absolute left-[8%] top-[22%] h-[62vh] w-[44vw] rounded-full bg-[#e0956a]" />
          <div className="gate-drift-2 absolute left-[38%] top-[18%] h-[70vh] w-[40vw] rounded-full bg-[#f4c09a]/90" />
          <div className="gate-drift absolute left-[62%] top-[28%] h-[60vh] w-[42vw] rounded-full bg-[#c2703f] [animation-delay:-6s]" />
          <div className="gate-drift-2 absolute left-[20%] top-[60%] h-[40vh] w-[60vw] rounded-full bg-[#ff5a1f]/40 [animation-delay:-3s]" />
        </div>
      )}
      <div className={`absolute inset-0 ${site.gateVideo || images.length ? "bg-black/35" : "bg-black/10"}`} />
    </div>
  );
}
