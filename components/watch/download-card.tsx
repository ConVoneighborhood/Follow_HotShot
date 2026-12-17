import Link from "next/link";
import type { Download } from "@/lib/vip";
import { formatPrice } from "@/lib/site";
import { Lock, posterBg } from "./poster";

const kindLabel = { video: "Video", ebook: "eBook", audio: "Music", other: "File" } as const;
const tierLabel = { free: "Free with account", member: "Included with Member", vip: "Included with Premium" } as const;

export function DownloadCard({ d, allowed, size, compact = false }: { d: Download; allowed: boolean; size?: string | null; compact?: boolean }) {
  const portrait = d.kind === "ebook";
  const price = formatPrice(d.price_cents);
  const cover = (
    <div className={`relative ${portrait ? "aspect-[2/3]" : "aspect-square"} overflow-hidden rounded-md`} style={{ background: posterBg(d.id) }}>
      {d.cover_url ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={d.cover_url} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      ) : (
        <div className="absolute inset-0 grain" aria-hidden />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
      <span className="absolute left-1.5 top-1.5 rounded bg-black/70 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide">{kindLabel[d.kind]}</span>
      {!allowed && <span className="absolute right-1.5 top-1.5 rounded bg-black/70 p-1 text-gold"><Lock className="h-3 w-3" /></span>}
      {d.sample && <span className="absolute bottom-[46px] left-1.5 rounded bg-white/15 px-1.5 py-0.5 text-[10px] font-semibold uppercase text-white/80">Sample</span>}
      <p className="display absolute inset-x-2 bottom-2 text-lg leading-[0.95]">{d.title}</p>
    </div>
  );

  if (compact) {
    return (
      <Link href="/watch/downloads" className={`block shrink-0 snap-start ${portrait ? "w-32 sm:w-40" : "w-40 sm:w-48"}`}>
        {cover}
      </Link>
    );
  }

  return (
    <article className="flex flex-col">
      {cover}
      <p className="mt-2 text-xs text-mute">{[tierLabel[d.access], size].filter(Boolean).join(" · ")}</p>
      <div className="mt-2">
        {allowed ? (
          <a href={`/watch/download/${d.id}`} className="flex items-center justify-center gap-2 rounded-md bg-white py-2.5 text-sm font-bold text-black hover:bg-white/85">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden><path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 20h14" /></svg>
            Download
          </a>
        ) : price && !d.sample ? (
          <a href={`/watch/checkout?item=download&id=${d.id}`} className="block rounded-md bg-hot py-2.5 text-center text-sm font-bold text-ink hover:bg-hot-2">Buy {price}</a>
        ) : (
          <Link href="/watch/premium#plans" className="block rounded-md bg-white/15 py-2.5 text-center text-sm font-bold hover:bg-white/25">
            {d.access === "member" ? "Get Member" : d.access === "free" ? "Sign in" : "Get Premium"}
          </Link>
        )}
      </div>
    </article>
  );
}
