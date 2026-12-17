import type { Metadata } from "next";
import Link from "next/link";
import { getWatchData } from "@/lib/watch-data";
import { WatchNav } from "@/components/watch/watch-nav";
import { PosterCard } from "@/components/watch/poster";

export const metadata: Metadata = { title: "My List" };

export default async function MyListPage() {
  const w = await getWatchData();
  const list = w.videos.filter((v) => w.myList.has(v.id));
  return (
    <div className="pb-16">
      <WatchNav active="my-list" collections={w.collections} />
      <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6">
        <h1 className="display text-5xl sm:text-7xl">My List</h1>
        {list.length === 0 ? (
          <div className="mt-8 rounded-xl border border-dashed border-line p-10 text-center">
            <p className="text-mute">Tap <span className="font-semibold text-paper">+ My List</span> on any video to save it here.</p>
            <Link href="/watch" className="mt-5 inline-block rounded-md bg-white px-5 py-2.5 font-bold text-black">Browse videos</Link>
          </div>
        ) : (
          <div className="mt-6 flex flex-wrap gap-3">
            {list.map((v) => <PosterCard key={v.id} v={v} locked={!w.playable(v)} />)}
          </div>
        )}
      </section>
    </div>
  );
}
