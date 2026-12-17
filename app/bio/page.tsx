import type { Metadata } from "next";
import Link from "next/link";
import { bioPhotos } from "@/lib/catalog";

export const metadata: Metadata = { title: "Bio" };

export default function BioPage() {
  const [main, ...rest] = bioPhotos;
  return (
    <>
      <section className="mx-auto grid max-w-6xl gap-10 px-4 pt-12 sm:px-6 md:grid-cols-[1fr_1.2fr] md:items-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={main.src} alt={main.alt} className="aspect-[4/5] w-full rounded-3xl object-cover object-top" />
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">Bio</p>
          <h1 className="display mt-2 text-6xl sm:text-8xl">Who is Follow <span className="text-hot">Hotshot</span>?</h1>
          <div className="mt-6 space-y-4 text-lg text-paper/85">
            <p>Follow Hotshot is a successful content creator, recording artist and entrepreneur with a knack for turning creative visions into reality.</p>
            <p>Known for his raw, addictive content, he takes his audience on immersive journeys across the globe, showcasing different cultures.</p>
            <p>After building a YouTube audience of almost 100,000 subscribers, his channel was terminated for its explicit nature. That led to the creation of his own website.</p>
            <p>Here, members get uncensored uploads, signature merchandise and educational material. His platform isn&apos;t just entertainment: it&apos;s a destination for people who want to enjoy life and set their own rules.</p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/watch" className="rounded-full bg-hot px-6 py-3 font-semibold text-ink hover:bg-hot-2">Watch Now</Link>
            <Link href="/music" className="rounded-full border border-paper/40 px-6 py-3 font-semibold hover:border-paper">His music</Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-5">
          {rest.map((p) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={p.src} src={p.src} alt={p.alt} loading="lazy" className="aspect-[3/4] w-full rounded-2xl object-cover" />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6">
        <div className="rounded-3xl border border-hot/40 bg-gradient-to-r from-hot/20 to-transparent p-8 sm:p-12">
          <span className="rounded bg-hot px-2 py-1 text-xs font-bold uppercase text-ink">Coming soon</span>
          <h2 className="display mt-3 text-5xl sm:text-6xl">The Follow Hotshot Tour</h2>
          <p className="mt-3 max-w-lg text-paper/85">Ticket pre-orders open soon. Get on the email list to hear first.</p>
        </div>
      </section>
    </>
  );
}
