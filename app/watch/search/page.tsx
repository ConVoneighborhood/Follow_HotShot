import type { Metadata } from "next";
import { getWatchData } from "@/lib/watch-data";
import { WatchNav } from "@/components/watch/watch-nav";
import { PosterCard } from "@/components/watch/poster";
import { DownloadCard } from "@/components/watch/download-card";

export const metadata: Metadata = { title: "Search" };

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const [{ q = "" }, w] = await Promise.all([searchParams, getWatchData()]);
  const term = q.trim().toLowerCase().slice(0, 80);
  const has = (s: string | null) => !!s && s.toLowerCase().includes(term);
  const videos = term ? w.videos.filter((v) => has(v.title) || has(v.collection) || has(v.description)) : [];
  const downloads = term ? w.downloads.filter((d) => has(d.title) || has(d.description)) : [];

  return (
    <div className="pb-16">
      <WatchNav active="search" collections={w.collections} />
      <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6">
        <form action="/watch/search" role="search" className="relative">
          <label htmlFor="q" className="sr-only">Search videos and downloads</label>
          <svg viewBox="0 0 24 24" className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-mute" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
          <input id="q" name="q" defaultValue={q} autoFocus placeholder="Search videos, series, books…" className="w-full rounded-md bg-ink-3 py-4 pl-12 pr-4 text-lg outline-none ring-1 ring-line focus:ring-paper/60" />
        </form>

        {!term ? (
          <>
            <h2 className="mt-8 text-xl font-bold">Browse categories</h2>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {w.collections.map((c) => (
                <a key={c} href={`/watch/premium?c=${encodeURIComponent(c)}`} className="poster rounded-xl px-4 py-6 font-bold hover:ring-2 hover:ring-white/50">{c}</a>
              ))}
            </div>
          </>
        ) : videos.length + downloads.length === 0 ? (
          <p className="mt-10 text-center text-mute">No results for “{q}”.</p>
        ) : (
          <>
            {videos.length > 0 && (
              <>
                <h2 className="mt-8 text-xl font-bold">Videos</h2>
                <div className="mt-4 flex flex-wrap gap-3">{videos.map((v) => <PosterCard key={v.id} v={v} locked={!w.playable(v)} />)}</div>
              </>
            )}
            {downloads.length > 0 && (
              <>
                <h2 className="mt-10 text-xl font-bold">Downloads</h2>
                <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">{downloads.map((d) => <DownloadCard key={d.id} d={d} allowed={w.canDl(d)} />)}</div>
              </>
            )}
          </>
        )}
      </section>
    </div>
  );
}
