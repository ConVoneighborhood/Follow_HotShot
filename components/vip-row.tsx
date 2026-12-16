import Link from "next/link";
import type { VipVideo } from "@/lib/vip";

function dur(s: number | null) {
  if (!s) return null;
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
  return h ? `${h}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}` : `${m}:${String(sec).padStart(2, "0")}`;
}

export function VipCard({ v }: { v: VipVideo }) {
  return (
    <Link href={`/watch/v/${v.slug}`} className="group block w-64 shrink-0 snap-start sm:w-72">
      <div className="poster relative aspect-video overflow-hidden rounded-xl ring-hot/0 transition group-hover:ring-2 group-hover:ring-hot">
        {v.thumbnail_url && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={v.thumbnail_url} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
        )}
        {dur(v.duration_seconds) && <span className="absolute bottom-2 right-2 rounded bg-ink/80 px-1.5 py-0.5 text-xs tabular-nums">{dur(v.duration_seconds)}</span>}
        {!v.published_at && <span className="absolute left-2 top-2 rounded bg-gold px-1.5 py-0.5 text-xs font-bold text-ink">DRAFT</span>}
      </div>
      <h3 className="mt-2 truncate text-sm font-semibold group-hover:text-hot-2">{v.title}</h3>
    </Link>
  );
}

export function VipRow({ title, videos }: { title: string; videos: VipVideo[] }) {
  return (
    <section className="pt-10">
      <h2 className="display mb-3 px-4 text-2xl sm:px-6 sm:text-3xl">{title}</h2>
      <div className="flex snap-x gap-4 overflow-x-auto px-4 pb-3 sm:px-6 [scrollbar-width:thin]">
        {videos.map((v) => (
          <VipCard key={v.id} v={v} />
        ))}
      </div>
    </section>
  );
}
