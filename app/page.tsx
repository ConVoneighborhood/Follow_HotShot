import Link from "next/link";
import { getUpcomingLive, getVideos } from "@/lib/content";
import { Section } from "@/components/page-hero";
import { ComingSoon, VideoGrid } from "@/components/video-card";
import { LiveList } from "@/components/live-list";
import { EmailSignup } from "@/components/email-signup";
import { site } from "@/lib/site";
import { FilmStill } from "@/components/film-still";

export const revalidate = 60;

const shelves = [
  { href: "/vlogs", title: "Vlogs", category: "vlog" as const, poster: "" },
  { href: "/travel", title: "Travel", category: "travel" as const, poster: "poster-travel" },
  { href: "/animation", title: "Animation", category: "animation" as const, poster: "poster-animation" },
  { href: "/music", title: "Music", category: "music" as const, poster: "poster-music" },
];

const storeAisles = [
  { key: "apparel", title: "T-Shirts", note: "Wear it", poster: "poster-travel" },
  { key: "book", title: "Books", note: "eBook · Paperback · Hardcover", poster: "" },
  { key: "adult_toy", title: "Adult Toys", note: "18+", poster: "poster-music" },
  { key: "music", title: "Music", note: "Listen", poster: "poster-animation" },
];

export default async function Home() {
  const [latest, live] = await Promise.all([getVideos(undefined, 8), getUpcomingLive(3)]);

  return (
    <>
      {/* TODO(brand): replace gradient with a safe-for-work hero photo or clip once supplied */}
      <section className="relative overflow-hidden border-b border-line grain">
        {/* Same shot as the sign-up wall, now un-blurred for signed-in visitors */}
        {site.gateImage ? <FilmStill blurred={false} /> : <div className="absolute inset-0 poster opacity-70" aria-hidden />}
        <div className="relative mx-auto flex min-h-[78vh] max-w-7xl flex-col justify-end px-4 pb-16 pt-24 sm:px-6">
          <span className="mb-5 w-fit rounded-full bg-black/80 px-5 py-2 text-base font-semibold text-gold">Coming soon</span>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-gold">The official home of</p>
          <h1 className="display text-[18vw] sm:text-[11rem] lg:text-[13rem]">
            Follow<br />
            <span className="text-hot">Hotshot</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-paper/85 sm:text-xl">{site.tagline}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/vlogs" className="rounded-full bg-paper px-7 py-3.5 font-semibold text-ink hover:bg-gold">Start watching</Link>
            <Link href="/join" className="rounded-full border border-paper/40 px-7 py-3.5 font-semibold hover:border-paper">Become a Member</Link>
          </div>
        </div>
      </section>

      <Section title="Latest drops" action={<Link href="/vlogs" className="text-sm text-mute hover:text-paper">See all →</Link>}>
        <VideoGrid videos={latest} empty={<ComingSoon label="vlog" />} />
      </Section>

      <Section title="Browse">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {shelves.map((s) => (
            <Link key={s.href} href={s.href} className={`poster ${s.poster} group relative flex aspect-[3/4] items-end overflow-hidden rounded-2xl p-4 sm:p-5`}>
              <span className="display text-3xl sm:text-5xl transition-transform group-hover:-translate-y-1">{s.title}</span>
              <span className="absolute right-5 top-5 text-2xl opacity-0 transition-opacity group-hover:opacity-100">→</span>
            </Link>
          ))}
        </div>
      </Section>

      <Section title="Shop" action={<Link href="/shop" className="text-sm text-mute hover:text-paper">All products →</Link>}>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {storeAisles.map((a) => (
            <Link key={a.key} href={`/shop?c=${a.key}`} className={`poster ${a.poster} group relative flex aspect-square flex-col justify-end overflow-hidden rounded-2xl p-4 sm:p-5`}>
              <span className="text-xs font-semibold uppercase tracking-widest text-gold">{a.note}</span>
              <span className="display mt-1 text-3xl sm:text-4xl transition-transform group-hover:-translate-y-1">{a.title}</span>
            </Link>
          ))}
        </div>
      </Section>

      <Section title="Up next live" action={<Link href="/live" className="text-sm text-mute hover:text-paper">Full calendar →</Link>}>
        <LiveList events={live} />
      </Section>

      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl border border-line bg-ink-2 p-8 sm:p-14 grain">
          <h2 className="display max-w-3xl text-5xl sm:text-7xl">
            Nobody can <span className="text-hot">ban</span> this channel.
          </h2>
          <p className="mt-5 max-w-xl text-lg text-mute">
            Platforms come and go. Get on the email list and you&apos;ll always know where to find new videos and when the next live starts.
          </p>
          <div className="mt-8 max-w-xl">
            <EmailSignup source="home" large />
          </div>
        </div>
      </section>
    </>
  );
}
