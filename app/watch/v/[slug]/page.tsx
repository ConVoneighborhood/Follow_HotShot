import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getVipVideo, getVideoSource } from "@/lib/vip";
import { getWatchData } from "@/lib/watch-data";
import { formatPrice } from "@/lib/site";
import { WatchNav } from "@/components/watch/watch-nav";
import { PosterCard, Row, Lock, duration, posterBg } from "@/components/watch/poster";
import { MyListButton } from "@/components/watch/my-list-button";
import { TrackedPlayer } from "@/components/watch/tracked-player";
import { PreviewBanner } from "@/components/preview-banner";

export const metadata: Metadata = { title: "Watch" };

export default async function VideoPage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ play?: string }> }) {
  const [{ slug }, { play }] = await Promise.all([params, searchParams]);
  const [video, w] = await Promise.all([getVipVideo(slug), getWatchData()]);
  if (!video) notFound();

  const allowed = w.playable(video);
  const src = allowed ? await getVideoSource(slug) : null;
  const ppv = formatPrice(video.ppv_price_cents);
  const resume = w.progress.get(video.id)?.position_seconds ?? 0;
  const more = w.videos.filter((v) => v.collection === video.collection && v.id !== video.id);

  return (
    <div className="pb-16">
      <WatchNav active="none" collections={w.collections} />
      {w.access.state === "ok" && w.access.preview && <PreviewBanner />}
      <div className="mx-auto max-w-6xl px-4 pt-5 sm:px-6">
        <Link href="/watch" className="text-sm text-mute hover:text-paper">‹ Back</Link>
        <div className="mt-3">
          {src ? (
            <TrackedPlayer videoId={video.id} src={src} poster={video.thumbnail_url} title={video.title} startAt={resume} autoPlay={play === "1"} />
          ) : (
            <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-xl" style={{ background: posterBg(video.id) }}>
              {video.thumbnail_url && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={video.thumbnail_url} alt="" className="absolute inset-0 h-full w-full scale-110 object-cover blur-md brightness-50" />
              )}
              <div className="relative px-6 text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-black/60 text-gold"><Lock className="h-7 w-7" /></span>
                {allowed ? (
                  <p className="mt-4 text-paper/85">This video is being uploaded. Check back soon.</p>
                ) : w.access.state === "closed" ? (
                  <p className="mt-4 text-paper/85">You&apos;re subscribed. The premium library opens very soon.</p>
                ) : (
                  <>
                    <p className="mt-4 text-lg font-bold">Premium video</p>
                    <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                      <Link href="/watch/premium#plans" className="rounded-md bg-hot px-6 py-3 font-bold text-ink hover:bg-hot-2">Get Premium</Link>
                      {ppv && <a href={`/watch/checkout?item=ppv&id=${video.id}`} className="rounded-md bg-white px-6 py-3 font-bold text-black hover:bg-white/85">Unlock this video · {ppv}</a>}
                    </div>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
        <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h1 className="display text-4xl sm:text-5xl">{video.title}</h1>
            <p className="mt-1 text-sm text-mute">{[video.collection, duration(video.duration_seconds), ppv && `PPV ${ppv}`].filter(Boolean).join(" · ")}</p>
            {video.description && <p className="mt-3 max-w-3xl text-paper/85">{video.description}</p>}
          </div>
          <MyListButton videoId={video.id} inList={w.myList.has(video.id)} signedIn={!!w.profile} className="shrink-0 text-base" />
        </div>
      </div>
      {more.length > 0 && (
        <Row title={`More from ${video.collection}`}>
          {more.map((v) => <PosterCard key={v.id} v={v} locked={!w.playable(v)} />)}
        </Row>
      )}
    </div>
  );
}
