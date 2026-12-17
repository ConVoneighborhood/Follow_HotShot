import type { Metadata } from "next";
import Link from "next/link";
import { getWatchData } from "@/lib/watch-data";
import { WatchNav } from "@/components/watch/watch-nav";
import { Hero } from "@/components/watch/hero";
import { PosterCard, Row } from "@/components/watch/poster";
import { DownloadCard } from "@/components/watch/download-card";
import { PreviewBanner } from "@/components/preview-banner";

export const metadata: Metadata = { title: "Watch Now" };

export default async function WatchHome() {
  const w = await getWatchData();
  const featured = w.videos.find((v) => v.featured) ?? w.videos[0];
  const byId = new Map(w.videos.map((v) => [v.id, v]));

  const continueWatching = [...w.progress.entries()]
    .map(([id, p]) => ({ v: byId.get(id), p }))
    .filter((x): x is { v: NonNullable<typeof x.v>; p: typeof x.p } => !!x.v && (!x.p.duration_seconds || x.p.position_seconds < x.p.duration_seconds * 0.95));
  const myList = w.videos.filter((v) => w.myList.has(v.id));
  const subscribed = w.access.state === "ok" || w.access.state === "closed";

  return (
    <div className="pb-16">
      <WatchNav active="home" collections={w.collections} />
      {w.access.state === "ok" && w.access.preview && <PreviewBanner />}
      {w.access.state === "closed" && (
        <p className="mx-auto mt-4 max-w-7xl px-4 text-sm text-gold sm:px-6">You&apos;re subscribed. The premium library opens very soon.</p>
      )}

      {featured && <Hero v={featured} playable={w.playable(featured)} inList={w.myList.has(featured.id)} signedIn={!!w.profile} badge={featured.sample ? "Sample" : "Featured"} />}

      {!subscribed && (
        <section className="mx-auto max-w-7xl px-4 pt-6 sm:px-6">
          <Link href="/watch/premium#plans" className="flex items-center justify-between gap-4 rounded-xl border border-hot/40 bg-gradient-to-r from-hot/25 to-transparent px-5 py-4 hover:border-hot">
            <span>
              <span className="block font-bold">Unlock everything with Premium</span>
              <span className="text-sm text-paper/75">Every video uncut, downloads and subscriber-only lives.</span>
            </span>
            <span className="shrink-0 rounded-md bg-hot px-4 py-2 text-sm font-bold text-ink">See plans</span>
          </Link>
        </section>
      )}

      {continueWatching.length > 0 && (
        <Row title={`Continue Watching for ${w.name}`}>
          {continueWatching.map(({ v, p }) => (
            <PosterCard key={v.id} v={v} wide locked={!w.playable(v)} progress={p.duration_seconds ? p.position_seconds / p.duration_seconds : 0.05} />
          ))}
        </Row>
      )}

      {myList.length > 0 && (
        <Row title="My List" href="/watch/my-list">
          {myList.map((v) => <PosterCard key={v.id} v={v} locked={!w.playable(v)} />)}
        </Row>
      )}

      {w.collections.map((c) => (
        <Row key={c} title={c} href={`/watch/premium?c=${encodeURIComponent(c)}`}>
          {w.videos.filter((v) => v.collection === c).map((v) => <PosterCard key={v.id} v={v} locked={!w.playable(v)} />)}
        </Row>
      ))}

      <Row title="Download Videos & Books" href="/watch/downloads">
        {w.downloads.map((d) => <DownloadCard key={d.id} d={d} allowed={w.canDl(d)} compact />)}
      </Row>

      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6">
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            { href: "/vlogs", t: "Free to watch", d: "Vlogs, travel, animation & music" },
            { href: "/live", t: "Live shows", d: "See what's streaming next" },
            { href: "/shop", t: "Shop", d: "T-shirts, books & more" },
          ].map((x) => (
            <Link key={x.href} href={x.href} className="rounded-xl border border-line bg-ink-2 px-5 py-4 hover:border-paper/40">
              <span className="block font-bold">{x.t} ›</span>
              <span className="text-sm text-mute">{x.d}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
