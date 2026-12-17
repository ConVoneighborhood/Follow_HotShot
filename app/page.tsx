import Link from "next/link";
import { getUpcomingLive, getVideos } from "@/lib/content";
import { Section } from "@/components/page-hero";
import { ComingSoon, VideoGrid } from "@/components/video-card";
import { LiveList } from "@/components/live-list";
import { EmailSignup } from "@/components/email-signup";
import { site, formatPrice } from "@/lib/site";
import { ebook, events, releases, tees } from "@/lib/catalog";

export const revalidate = 60;

const shelves = [
  { href: "/vlogs", title: "Vlogs", img: "/brand/hotshot-park.jpg" },
  { href: "/travel", title: "Travel", img: "/brand/hotshot-beach.jpg" },
  { href: "/animation", title: "Animation", img: "/brand/logo-mockup.jpg" },
  { href: "/music", title: "Music", img: "/brand/studio.jpg" },
];

const storeAisles = [
  { key: "apparel", title: "T-Shirts", note: "Wear it", img: "/brand/tee-need-all-mine-today.jpg" },
  { key: "book", title: "Books", note: "eBook · Paperback · Hardcover", img: "/brand/ebook-how-to-get-da-draws.jpg" },
  { key: "adult_toy", title: "Adult Toys", note: "18+", img: "" },
  { key: "music", title: "Music", note: "Singles & albums", img: "/brand/cover-wine-ya-body.jpg" },
];

function Img({ src, alt = "", className = "" }: { src: string; alt?: string; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} loading="lazy" className={className} />;
}

export default async function Home() {
  const [latest, live] = await Promise.all([getVideos(undefined, 8), getUpcomingLive(3)]);
  const tee = tees[0];
  const album = releases.find((r) => r.slug === "paid-da-cost")!;
  const singles = releases.filter((r) => r.type === "Single");
  const bookMail = `mailto:${site.contactEmail}?subject=${encodeURIComponent("Book a Lucrative Habits session")}`;

  return (
    <>
      {/* Hero: Follow Hotshot himself */}
      <section className="relative overflow-hidden border-b border-line">
        <Img src="/brand/hotshot-green.jpg" alt="Follow Hotshot" className="absolute inset-0 h-full w-full object-cover object-top md:left-auto md:w-1/2" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/10 md:bg-gradient-to-r md:from-ink md:via-ink md:via-50% md:to-ink/0" />
        <div className="relative mx-auto flex min-h-[82vh] max-w-7xl flex-col justify-end px-4 pb-14 pt-24 sm:px-6 md:min-h-[78vh] md:justify-center">
          <span className="mb-5 w-fit rounded-full bg-black/80 px-5 py-2 text-base font-semibold text-gold">Coming soon</span>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-gold">Travel influencer · Recording artist · Entrepreneur</p>
          <h1 className="display text-[19vw] leading-[0.85] sm:text-[9rem] lg:text-[11rem]">
            Follow<br />
            <span className="text-hot">Hotshot</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg text-paper/85 sm:text-xl">
            Raw, addictive content from across the globe. Uncensored uploads, signature merch and music, on his own platform.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/watch" className="rounded-full bg-hot px-7 py-3.5 font-semibold text-ink hover:bg-hot-2">Watch Now</Link>
            <Link href="/shop" className="rounded-full border border-paper/40 px-7 py-3.5 font-semibold hover:border-paper">Shop</Link>
          </div>
        </div>
      </section>

      {/* Uncensored teaser: image is pre-blurred on disk */}
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6">
        <Link href="/watch" className="group relative block overflow-hidden rounded-3xl border border-line">
          <Img src="/brand/uncensored-2-blur.jpg" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent sm:bg-gradient-to-r sm:from-black/80 sm:via-black/30 sm:to-transparent" />
          <div className="relative flex min-h-[320px] flex-col justify-end p-6 sm:min-h-[380px] sm:p-12">
            <span className="w-fit rounded bg-hot px-2 py-1 text-xs font-bold uppercase text-ink">18+ · Subscribers</span>
            <h2 className="display mt-3 max-w-xl text-5xl sm:text-7xl">Sexy Foreign Women <span className="text-hot">Uncensored</span></h2>
            <p className="mt-3 max-w-md text-paper/85">Follow Hotshot as he travels the world. Watch from his point of view, uncensored.</p>
            <span className="mt-6 w-fit rounded-full bg-white px-6 py-3 font-bold text-black group-hover:bg-white/85">Watch Now ›</span>
          </div>
        </Link>
      </section>

      {/* New drops: tee, eBook, album */}
      <Section title="New drops" action={<Link href="/shop" className="text-sm text-mute hover:text-paper">All products →</Link>}>
        <div className="grid gap-4 md:grid-cols-3">
          <Link href={`/shop/${tee.slug}`} className="group overflow-hidden rounded-2xl border border-line bg-ink-2 hover:border-paper/40">
            <div className="aspect-square overflow-hidden bg-white"><Img src={tee.image} alt={tee.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" /></div>
            <div className="p-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-hot">T-Shirt · {formatPrice(tee.price_cents)}</p>
              <h3 className="mt-1 text-lg font-bold">{tee.name}</h3>
              <p className="mt-1 text-sm italic text-mute">&ldquo;{tee.tagline}&rdquo;</p>
            </div>
          </Link>
          <Link href="/shop/how-to-get-da-draws" className="group overflow-hidden rounded-2xl border border-line bg-ink-2 hover:border-paper/40">
            <div className="aspect-square overflow-hidden"><Img src={ebook.image} alt={ebook.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" /></div>
            <div className="p-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-hot">eBook · Pre-order coming soon</p>
              <h3 className="mt-1 text-lg font-bold">{ebook.title}</h3>
              <p className="mt-1 text-sm italic text-mute">&ldquo;{ebook.tagline}&rdquo;</p>
            </div>
          </Link>
          <Link href="/music" className="group overflow-hidden rounded-2xl border border-line bg-ink-2 hover:border-paper/40">
            <div className="aspect-square overflow-hidden"><Img src={album.cover} alt={album.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" /></div>
            <div className="p-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-hot">New album · Pre-order coming soon</p>
              <h3 className="mt-1 text-lg font-bold">{album.title}</h3>
              <p className="mt-1 text-sm text-mute">16 tracks. Hear the singles now.</p>
            </div>
          </Link>
        </div>
      </Section>

      {/* Music */}
      <Section title="Music" action={<Link href="/music" className="text-sm text-mute hover:text-paper">All releases →</Link>}>
        <div className="-mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6 [scrollbar-width:none]">
          {singles.map((r) => (
            <Link key={r.slug} href={`/music#${r.slug}`} className="group w-40 shrink-0 snap-start sm:w-48">
              <div className="aspect-square overflow-hidden rounded-xl">
                <Img src={r.cover} alt={r.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <p className="mt-2 truncate text-sm font-semibold group-hover:text-hot-2">{r.title}</p>
              <p className="truncate text-xs text-mute">{r.feat ? `ft. ${r.feat}` : "Single"}</p>
            </Link>
          ))}
        </div>
      </Section>

      {/* Book with Follow Hotshot */}
      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6">
        <div className="grid overflow-hidden rounded-3xl border border-line bg-ink-2 md:grid-cols-2">
          <Img src="/brand/book-with-hotshot.jpg" alt="Book with Follow Hotshot" className="h-full max-h-[460px] w-full object-cover" />
          <div className="flex flex-col justify-center p-7 sm:p-12">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">Book with Follow Hotshot</p>
            <h2 className="display mt-2 text-5xl sm:text-6xl">Lucrative Habits Consulting</h2>
            <p className="mt-4 text-lg text-paper/85">Discuss your goals to travel the world or blueprint new hustles.</p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              {["1 Hr Session", "2 Hr Session"].map((s) => (
                <a key={s} href={bookMail} className="rounded-xl border border-line bg-ink px-4 py-4 text-center font-semibold hover:border-hot">{s}</a>
              ))}
            </div>
            <p className="mt-4 text-sm text-mute">Email <a href={bookMail} className="underline hover:text-paper">{site.contactEmail}</a> to book.</p>
          </div>
        </div>
      </section>

      {/* Events */}
      <Section title="Seminars & parties" action={<span className="text-sm text-gold">Coming soon</span>}>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {events.map((e) => (
            <div key={e.title} className="group relative aspect-[3/4] overflow-hidden rounded-2xl">
              <Img src={e.image} className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              <span className="absolute left-3 top-3 rounded bg-hot px-2 py-0.5 text-[11px] font-bold uppercase text-ink">Coming soon</span>
              <div className="absolute inset-x-0 bottom-0 p-4">
                <h3 className="font-bold leading-snug">{e.title}</h3>
                <p className="mt-1 text-xs text-paper/75">{e.where}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Shop" action={<Link href="/shop" className="text-sm text-mute hover:text-paper">All products →</Link>}>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {storeAisles.map((a) => (
            <Link key={a.key} href={`/shop?c=${a.key}`} className="poster poster-music group relative flex aspect-square flex-col justify-end overflow-hidden rounded-2xl p-4 sm:p-5">
              {a.img && <Img src={a.img} className="absolute inset-0 h-full w-full object-cover opacity-80 transition-transform duration-500 group-hover:scale-105" />}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
              <span className="relative text-xs font-semibold uppercase tracking-widest text-gold">{a.note}</span>
              <span className="display relative mt-1 text-3xl sm:text-4xl">{a.title}</span>
            </Link>
          ))}
        </div>
      </Section>

      <Section title="Browse">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {shelves.map((s) => (
            <Link key={s.href} href={s.href} className="group relative flex aspect-[3/4] items-end overflow-hidden rounded-2xl p-4 sm:p-5">
              <Img src={s.img} className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
              <span className="display relative text-3xl sm:text-5xl">{s.title}</span>
            </Link>
          ))}
        </div>
      </Section>

      <Section title="Latest drops" action={<Link href="/vlogs" className="text-sm text-mute hover:text-paper">See all →</Link>}>
        <VideoGrid videos={latest} empty={<ComingSoon label="vlog" />} />
      </Section>

      <Section title="Up next live" action={<Link href="/live" className="text-sm text-mute hover:text-paper">Full calendar →</Link>}>
        <LiveList events={live} />
      </Section>

      {/* Tip jar */}
      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6">
        <div className="grid items-center gap-6 overflow-hidden rounded-3xl border border-line bg-ink-2 md:grid-cols-2">
          <Img src="/brand/tip-jar.jpg" alt="Follow Hotshot tip jar" className="h-full max-h-[380px] w-full object-cover" />
          <div className="p-7 sm:p-10">
            <h2 className="display text-5xl sm:text-6xl">If you can trick, <span className="text-hot">you can tip</span></h2>
            <p className="mt-4 text-paper/85">Show some love and keep the content coming. Tipping opens with payments, coming soon.</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl border border-line bg-ink-2 p-8 sm:p-14 grain">
          <h2 className="display max-w-3xl text-5xl sm:text-7xl">
            Nobody can <span className="text-hot">ban</span> this channel.
          </h2>
          <p className="mt-5 max-w-xl text-lg text-mute">
            His YouTube channel reached almost 100,000 subscribers before it was taken down. Get on the email list and you&apos;ll always know where to find him.
          </p>
          <div className="mt-8 max-w-xl">
            <EmailSignup source="home" large />
          </div>
          <p className="mt-6 text-sm text-mute">Business: <a href={`mailto:${site.contactEmail}`} className="underline hover:text-paper">{site.contactEmail}</a></p>
        </div>
      </section>
    </>
  );
}
