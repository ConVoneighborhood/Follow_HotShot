import Link from "next/link";
import { categories, getVideos } from "@/lib/content";
import { PageHero } from "./page-hero";
import { ComingSoon, VideoGrid } from "./video-card";
import { EmailSignup } from "./email-signup";

export async function CategoryPage({ slug }: { slug: keyof typeof categories }) {
  const c = categories[slug];
  const videos = await getVideos(c.category, 48);
  return (
    <>
      <PageHero eyebrow="Watch" title={c.title}>{c.blurb}</PageHero>
      <div className="mx-auto max-w-7xl px-4 pt-12 sm:px-6">
        <VideoGrid videos={videos} empty={<ComingSoon label={slug === "vlogs" ? "vlog" : slug} />} />
        <div className="mt-14 flex flex-col gap-6 rounded-2xl border border-line bg-ink-2 p-6 sm:p-8 md:flex-row md:items-center">
          <div className="md:flex-1">
            <h2 className="display text-3xl">Want the full episodes?</h2>
            <p className="mt-2 text-mute">Members get every full series, behind the scenes and no ads.</p>
          </div>
          <Link href="/join" className="rounded-full bg-hot px-6 py-3 text-center font-semibold text-ink hover:bg-hot-2">See membership</Link>
        </div>
        <div className="mt-8 max-w-xl">
          <p className="mb-2 text-sm font-semibold">Get an email when new {c.title.toLowerCase()} drop</p>
          <EmailSignup source={slug} />
        </div>
      </div>
    </>
  );
}
