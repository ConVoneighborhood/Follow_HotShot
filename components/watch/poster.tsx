import Link from "next/link";
import type { VipVideo } from "@/lib/vip";

const gradients = [
  "linear-gradient(160deg,#5a1a0e 0%,#1a0b08 70%)",
  "linear-gradient(160deg,#3b1d4a 0%,#120a16 70%)",
  "linear-gradient(160deg,#0f3a4a 0%,#081418 70%)",
  "linear-gradient(160deg,#4a3410 0%,#171008 70%)",
  "linear-gradient(160deg,#4a0f2a 0%,#16080e 70%)",
  "linear-gradient(160deg,#1d3a1a 0%,#0a140a 70%)",
];
export function posterBg(id: string) {
  let h = 0;
  for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return gradients[h % gradients.length];
}

export function duration(s: number | null) {
  if (!s) return null;
  const h = Math.floor(s / 3600), m = Math.round((s % 3600) / 60);
  return h ? `${h}h ${m}m` : `${m}m`;
}

export function Lock({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12 2a5 5 0 0 0-5 5v3H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-1V7a5 5 0 0 0-5-5Zm-3 8V7a3 3 0 1 1 6 0v3H9Z" />
    </svg>
  );
}

/** Netflix-style portrait poster. */
export function PosterCard({ v, locked, progress, wide = false }: { v: VipVideo; locked: boolean; progress?: number; wide?: boolean }) {
  const href = v.sample ? "/watch/premium" : `/watch/v/${v.slug}`;
  return (
    <Link href={href} className={`group relative block shrink-0 snap-start ${wide ? "w-64 sm:w-72" : "w-32 sm:w-40 lg:w-44"}`}>
      <div
        className={`relative ${wide ? "aspect-video" : "aspect-[2/3]"} overflow-hidden rounded-md ring-white/0 transition duration-300 group-hover:ring-2 group-hover:ring-white/70 group-hover:scale-[1.03]`}
        style={{ background: posterBg(v.id) }}
      >
        {v.thumbnail_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={v.thumbnail_url} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        ) : (
          <div className="absolute inset-0 grain" aria-hidden />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
        <span className="display absolute left-2 top-1.5 text-xl leading-none text-hot drop-shadow">FH</span>
        {locked && (
          <span className="absolute right-1.5 top-1.5 flex items-center gap-1 rounded bg-black/70 px-1.5 py-1 text-[10px] font-bold uppercase tracking-wide text-gold">
            <Lock className="h-3 w-3" /> {v.ppv_price_cents ? "PPV" : "Premium"}
          </span>
        )}
        {v.sample && <span className="absolute left-1.5 bottom-[52px] rounded bg-white/15 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white/80">Sample</span>}
        <p className={`display absolute inset-x-2 bottom-2 ${wide ? "text-2xl" : "text-lg sm:text-xl"} leading-[0.95] text-white`}>{v.title}</p>
        {progress !== undefined && (
          <div className="absolute inset-x-0 bottom-0 h-1 bg-white/25">
            <div className="h-full bg-hot" style={{ width: `${Math.min(100, Math.max(3, progress * 100))}%` }} />
          </div>
        )}
      </div>
      {wide && <p className="mt-1.5 truncate text-sm text-mute">{duration(v.duration_seconds)}</p>}
    </Link>
  );
}

export function Row({ title, href, children }: { title: string; href?: string; children: React.ReactNode }) {
  return (
    <section className="pt-8">
      <div className="mx-auto flex max-w-7xl items-baseline justify-between px-4 sm:px-6">
        <h2 className="text-xl font-bold sm:text-2xl">{title}</h2>
        {href && <Link href={href} className="text-sm text-mute hover:text-paper">See all ›</Link>}
      </div>
      <div className="mx-auto max-w-7xl">
        <div className="mt-3 flex snap-x gap-2.5 overflow-x-auto px-4 pb-2 sm:gap-3 sm:px-6 [scrollbar-width:none]">{children}</div>
      </div>
    </section>
  );
}
