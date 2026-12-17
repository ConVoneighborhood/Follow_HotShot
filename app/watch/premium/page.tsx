import type { Metadata } from "next";
import Link from "next/link";
import { getWatchData } from "@/lib/watch-data";
import { plans } from "@/lib/payments";
import { formatPrice } from "@/lib/site";
import { WatchNav } from "@/components/watch/watch-nav";
import { PosterCard, Row } from "@/components/watch/poster";

export const metadata: Metadata = { title: "Premium" };

export default async function PremiumPage({ searchParams }: { searchParams: Promise<{ c?: string; soon?: string }> }) {
  const [{ c, soon }, w] = await Promise.all([searchParams, getWatchData()]);
  const shown = c && w.collections.includes(c) ? [c] : w.collections;
  const status =
    w.access.state === "ok" ? "You have Premium. Enjoy everything." :
    w.access.state === "closed" ? "You're subscribed. The premium library opens very soon." : null;

  return (
    <div className="pb-16">
      <WatchNav active="premium" collections={w.collections} />

      <section className="relative overflow-hidden border-b border-line">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/uncensored-1-blur.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/60 to-ink/20" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-12 sm:px-6">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">Subscribers only · 18+</p>
          <h1 className="display mt-2 text-6xl sm:text-8xl">Premium</h1>
          <p className="mt-3 max-w-xl text-lg text-paper/85">The full, uncensored collection. Stream it, download it, and watch subscriber-only lives.</p>
          {status && <p className="mt-4 inline-block rounded-full bg-white/10 px-4 py-2 text-sm font-semibold">{status}</p>}
        </div>
      </section>

      <section id="plans" className="mx-auto max-w-6xl scroll-mt-32 px-4 pt-10 sm:px-6">
        <h2 className="text-2xl font-bold sm:text-3xl">Choose your plan</h2>
        {soon && (
          <p role="status" className="mt-4 rounded-xl border border-gold/40 bg-gold/10 px-4 py-3 text-sm">
            Payments are opening very soon. Your account is ready, so you can subscribe the moment checkout goes live.
          </p>
        )}
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {plans.map((p) => {
            const price = formatPrice(p.price);
            return (
              <div key={p.key} className={`relative flex flex-col rounded-2xl border p-6 ${p.highlight ? "border-hot bg-gradient-to-b from-hot/15 to-ink-2" : "border-line bg-ink-2"}`}>
                {p.highlight && <span className="absolute -top-3 left-6 rounded-full bg-hot px-3 py-1 text-xs font-bold uppercase text-ink">Most popular</span>}
                <h3 className="text-xl font-bold">{p.name}</h3>
                <p className="mt-1 text-sm text-mute">{p.blurb}</p>
                <p className="mt-4 text-3xl font-bold">
                  {price ? <>{price}<span className="text-base font-normal text-mute">{p.per}</span></> : <span className="text-lg text-mute">Price coming soon</span>}
                </p>
                <ul className="mt-4 flex-1 space-y-2 text-sm">
                  {p.perks.map((x) => (
                    <li key={x} className="flex gap-2"><span className="text-hot" aria-hidden>✓</span>{x}</li>
                  ))}
                </ul>
                <a href={`/watch/checkout?plan=${p.key}`} className={`mt-6 block rounded-md py-3 text-center font-bold ${p.highlight ? "bg-hot text-ink hover:bg-hot-2" : "bg-white text-black hover:bg-white/85"}`}>
                  Continue to payment
                </a>
              </div>
            );
          })}
        </div>

        <div className="mt-6 grid gap-3 text-sm text-mute sm:grid-cols-3">
          <p><span className="font-semibold text-paper">Secure checkout.</span> Payment is handled by a licensed processor. Your card never touches this site.</p>
          <p><span className="font-semibold text-paper">Pay-per-view.</span> Some videos can be unlocked on their own. Look for the PPV tag.</p>
          <p><span className="font-semibold text-paper">Cancel any time.</span> See <Link href="/refunds" className="underline">refunds &amp; cancellation</Link>.</p>
        </div>
      </section>

      <div className="pt-4">
        {shown.map((col) => (
          <Row key={col} title={col}>
            {w.videos.filter((v) => v.collection === col).map((v) => <PosterCard key={v.id} v={v} locked={!w.playable(v)} />)}
          </Row>
        ))}
        {c && <p className="mx-auto max-w-7xl px-4 pt-4 sm:px-6"><Link href="/watch/premium" className="text-sm text-mute hover:text-paper">← All categories</Link></p>}
      </div>
    </div>
  );
}
