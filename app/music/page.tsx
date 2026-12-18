import type { Metadata } from "next";
import Link from "next/link";
import { releases } from "@/lib/catalog";
import { formatPrice } from "@/lib/site";
import { getVideos } from "@/lib/content";
import { VideoGrid } from "@/components/video-card";

export const revalidate = 60;
export const metadata: Metadata = { title: "Music" };

export default async function MusicPage() {
  const albums = releases.filter((r) => r.type === "Album" && r.slug !== "anhedonia");
  const singles = releases.filter((r) => r.type === "Single");
  const videos = await getVideos("music", 12);

  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/studio.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink to-ink/30" />
        <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-20 sm:px-6">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">Discography</p>
          <h1 className="display mt-2 text-7xl sm:text-9xl">Music</h1>
          <p className="mt-3 max-w-xl text-lg text-paper/85">Albums and singles from Follow Hotshot. Buy direct, right here on his site.</p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="display pt-12 text-4xl">Albums</h2>
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {albums.map((a) => (
            <article id={a.slug} key={a.slug} className="grid scroll-mt-24 gap-5 rounded-2xl border border-line bg-ink-2 p-5 sm:grid-cols-[200px_1fr]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={a.cover} alt={a.title} className="aspect-square w-full rounded-xl object-cover" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-hot">{a.status === "preorder" ? "New album · Pre-order coming soon" : "Album"}</p>
                <h3 className="display mt-1 text-4xl">{a.title}</h3>
                {a.blurb && <p className="mt-2 text-sm text-mute">{a.blurb}</p>}
                {a.tracks && (
                  <ol className="mt-3 grid gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
                    {a.tracks.map((t, i) => (
                      <li key={t.title} className="flex justify-between gap-2 border-b border-line/60 py-1">
                        <span><span className="mr-2 tabular-nums text-mute">{String(i + 1).padStart(2, "0")}</span>{t.title}</span>
                        {t.length && <span className="tabular-nums text-mute">{t.length}</span>}
                      </li>
                    ))}
                  </ol>
                )}
                <span className="mt-4 inline-block rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-paper/80">{a.status === "preorder" ? "Pre-order coming soon" : "Buy album · coming soon"}</span>
              </div>
            </article>
          ))}
        </div>

        <h2 className="display pt-14 text-4xl">Singles</h2>
        <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
          {singles.map((s) => (
            <article id={s.slug} key={s.slug} className="scroll-mt-24">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.cover} alt={s.title} loading="lazy" className="aspect-square w-full rounded-xl object-cover" />
              <h3 className="mt-3 font-bold leading-snug">{s.title}</h3>
              <p className="text-sm text-mute">{s.feat ? `ft. ${s.feat}` : "Single"}</p>
              {s.blurb && <p className="mt-2 line-clamp-3 text-xs text-mute">{s.blurb}</p>}
              <div className="mt-3">
                {s.price_cents ? (
                  <Link href={`/shop/${s.slug}`} className="inline-block rounded-full bg-hot px-4 py-2 text-sm font-bold text-ink hover:bg-hot-2">Buy {formatPrice(s.price_cents)}</Link>
                ) : (
                  <span className="inline-block rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-paper/70">Coming soon</span>
                )}
              </div>
            </article>
          ))}
        </div>

        {videos.length > 0 && (
          <>
            <h2 className="display pt-14 text-4xl">Music videos</h2>
            <div className="mt-6"><VideoGrid videos={videos} /></div>
          </>
        )}
      </div>
    </>
  );
}
