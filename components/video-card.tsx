import type { Video } from "@/lib/content";

const posterClass: Record<string, string> = {
  travel: "poster-travel",
  animation: "poster-animation",
  music: "poster-music",
};

function duration(s: number | null) {
  if (!s) return null;
  const m = Math.floor(s / 60);
  return `${m}:${String(s % 60).padStart(2, "0")}`;
}

export function VideoCard({ video }: { video: Video }) {
  const d = duration(video.duration_seconds);
  return (
    <article className="group">
      <div className={`relative aspect-video overflow-hidden rounded-xl ${video.thumbnail_url ? "bg-ink-3" : `poster ${posterClass[video.category] ?? ""}`}`}>
        {video.thumbnail_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={video.thumbnail_url} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
        ) : (
          <span className="display absolute bottom-3 left-4 text-3xl text-paper/30">{video.category.replace(/_/g, " ")}</span>
        )}
        {video.tier === "member" && (
          <span className="absolute left-3 top-3 rounded-full bg-gold px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-ink">Members</span>
        )}
        {d && <span className="absolute bottom-3 right-3 rounded bg-ink/80 px-1.5 py-0.5 text-xs tabular-nums">{d}</span>}
      </div>
      <h3 className="mt-3 font-semibold leading-snug group-hover:text-hot-2">{video.title}</h3>
      {video.description && <p className="mt-1 line-clamp-2 text-sm text-mute">{video.description}</p>}
    </article>
  );
}

export function VideoGrid({ videos, empty }: { videos: Video[]; empty?: React.ReactNode }) {
  if (videos.length === 0) return <>{empty}</>;
  return (
    <div className="grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {videos.map((v) => (
        <VideoCard key={v.id} video={v} />
      ))}
    </div>
  );
}

export function ComingSoon({ label }: { label: string }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4" aria-label={`${label} coming soon`}>
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className={`poster ${posterClass[label] ?? ""} relative aspect-video rounded-xl ${i === 0 ? "" : "hidden sm:block opacity-50"}`}>
          {i === 0 && (
            <div className="absolute inset-0 flex flex-col justify-end p-4">
              <span className="display text-2xl">First drops coming soon</span>
              <span className="text-sm text-paper/70">Get an email when they land.</span>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
