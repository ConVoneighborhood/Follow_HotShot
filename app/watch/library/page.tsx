import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getAccess, getVipVideos } from "@/lib/vip";
import { VipRow } from "@/components/vip-row";
import { PreviewBanner } from "@/components/preview-banner";

export const metadata: Metadata = { title: "Library" };

export default async function LibraryPage() {
  const access = await getAccess();
  if (access.state === "anonymous") redirect("/login?next=/watch/library");
  if (access.state === "not_subscribed") redirect("/watch#plans");
  if (access.state === "closed") redirect("/watch");

  const videos = await getVipVideos();
  const featured = videos.find((v) => v.featured) ?? videos[0];
  const collections = new Map<string, typeof videos>();
  for (const v of videos) collections.set(v.collection, [...(collections.get(v.collection) ?? []), v]);

  return (
    <div className="pb-10">
      {access.preview && <PreviewBanner />}
      {featured ? (
        <section className="relative overflow-hidden">
          <div className="poster absolute inset-0">
            {featured.thumbnail_url && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={featured.thumbnail_url} alt="" className="h-full w-full object-cover opacity-60" />
            )}
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
          <div className="relative mx-auto flex min-h-[55vh] max-w-7xl flex-col justify-end px-4 pb-10 pt-24 sm:px-6">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">Featured</p>
            <h1 className="display mt-2 max-w-3xl text-5xl sm:text-7xl">{featured.title}</h1>
            {featured.description && <p className="mt-3 max-w-xl text-paper/85">{featured.description}</p>}
            <Link href={`/watch/v/${featured.slug}`} className="mt-6 w-fit rounded-full bg-paper px-8 py-3.5 text-lg font-semibold text-ink hover:bg-gold">▶ Play</Link>
          </div>
        </section>
      ) : (
        <div className="mx-auto max-w-3xl px-4 py-24 text-center">
          <h1 className="display text-5xl">Library</h1>
          <p className="mt-4 text-mute">No videos yet. Add rows to the <code>vip_videos</code> table in Supabase to fill the library.</p>
        </div>
      )}
      {[...collections.entries()].map(([name, list]) => (
        <VipRow key={name} title={name} videos={list} />
      ))}
    </div>
  );
}
