import type { Metadata } from "next";
import Link from "next/link";
import { formatBytes, getWatchData } from "@/lib/watch-data";
import { WatchNav } from "@/components/watch/watch-nav";
import { DownloadCard } from "@/components/watch/download-card";

export const metadata: Metadata = { title: "Downloads" };

const tabs = [
  { key: "all", label: "All" },
  { key: "video", label: "Videos" },
  { key: "ebook", label: "eBooks" },
  { key: "audio", label: "Music" },
] as const;

export default async function DownloadsPage({ searchParams }: { searchParams: Promise<{ k?: string }> }) {
  const [{ k }, w] = await Promise.all([searchParams, getWatchData()]);
  const active = tabs.find((t) => t.key === k)?.key ?? "all";
  const list = active === "all" ? w.downloads : w.downloads.filter((d) => d.kind === active);

  return (
    <div className="pb-16">
      <WatchNav active="downloads" collections={w.collections} />
      <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6">
        <h1 className="display text-5xl sm:text-7xl">Downloads</h1>
        <p className="mt-2 max-w-2xl text-mute">
          Save videos, eBooks and music to keep. Included with your plan, or buy single items. Want a printed book?{" "}
          <Link href="/shop?c=book" className="text-paper underline">Paperback &amp; hardcover are in the Shop</Link>.
        </p>
        <nav aria-label="Download types" className="mt-6 flex flex-wrap gap-2">
          {tabs.map((t) => (
            <Link
              key={t.key}
              href={t.key === "all" ? "/watch/downloads" : `/watch/downloads?k=${t.key}`}
              aria-current={active === t.key ? "page" : undefined}
              className={`rounded-full px-4 py-2 text-sm font-semibold ${active === t.key ? "bg-paper text-ink" : "border border-white/25 hover:border-white/60"}`}
            >
              {t.label}
            </Link>
          ))}
        </nav>
        {list.length === 0 ? (
          <p className="mt-10 rounded-xl border border-dashed border-line p-10 text-center text-mute">Nothing here yet. New downloads are added regularly.</p>
        ) : (
          <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
            {list.map((d) => <DownloadCard key={d.id} d={d} allowed={w.canDl(d)} size={formatBytes(d.file_size_bytes)} />)}
          </div>
        )}
        <p className="mt-10 text-xs text-mute">Downloads are for your personal use only and may not be shared or re-uploaded.</p>
      </section>
    </div>
  );
}
