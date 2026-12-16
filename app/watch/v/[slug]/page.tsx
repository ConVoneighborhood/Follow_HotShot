import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getAccess, getVipVideo, getVipVideos } from "@/lib/vip";
import { VideoPlayer } from "@/components/video-player";
import { VipRow } from "@/components/vip-row";
import { PreviewBanner } from "@/components/preview-banner";

export const metadata: Metadata = { title: "Watch" };

export default async function VideoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const access = await getAccess();
  if (access.state === "anonymous") redirect(`/login?next=/watch/v/${encodeURIComponent(slug)}`);
  if (access.state === "not_subscribed") redirect("/watch#plans");
  if (access.state === "closed") redirect("/watch");

  const video = await getVipVideo(slug);
  if (!video) notFound();
  const more = (await getVipVideos()).filter((v) => v.collection === video.collection && v.id !== video.id).slice(0, 20);

  return (
    <div className="pb-10">
      {access.preview && <PreviewBanner />}
      <div className="mx-auto max-w-6xl px-4 pt-6 sm:px-6">
        <Link href="/watch/library" className="text-sm text-mute hover:text-paper">← Library</Link>
        <div className="mt-4">
          {video.video_url ? (
            <VideoPlayer src={video.video_url} poster={video.thumbnail_url} title={video.title} />
          ) : (
            <div className="poster flex aspect-video items-center justify-center rounded-2xl text-mute">Video file not uploaded yet</div>
          )}
        </div>
        <h1 className="display mt-6 text-4xl sm:text-5xl">{video.title}</h1>
        <p className="mt-1 text-sm text-mute">{video.collection}</p>
        {video.description && <p className="mt-4 max-w-3xl text-paper/85">{video.description}</p>}
      </div>
      {more.length > 0 && <VipRow title={`More from ${video.collection}`} videos={more} />}
    </div>
  );
}
