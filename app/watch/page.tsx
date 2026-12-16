import type { Metadata } from "next";
import Link from "next/link";
import { getAccess } from "@/lib/vip";
import { getUser } from "@/lib/auth";
import { formatPrice, site } from "@/lib/site";

export const metadata: Metadata = { title: "Watch Now" };

const perks = [
  ["The full collection", "Every video, uncut, in one place. New drops added regularly."],
  ["Stream anywhere", "Phone, tablet, laptop or TV browser. No app to install."],
  ["Live & pay-per-view", "Subscriber-only live shows and special events."],
  ["Can't be taken down", "His own platform. No bans, no lost videos."],
];

export default async function WatchLanding() {
  const [access, user] = await Promise.all([getAccess(), getUser()]);
  const monthly = formatPrice(site.prices.vipMonthly);
  const annual = formatPrice(site.prices.vipAnnual);

  let cta: React.ReactNode;
  if (access.state === "anonymous") {
    cta = (
      <>
        <Link href="/signup?next=/watch" className="rounded-full bg-hot px-8 py-4 text-lg font-semibold text-ink hover:bg-hot-2">Register to watch</Link>
        <Link href="/login?next=/watch" className="rounded-full border border-paper/40 px-8 py-4 text-lg font-semibold hover:border-paper">Login</Link>
      </>
    );
  } else if (access.state === "ok") {
    cta = <Link href="/watch/library" className="rounded-full bg-hot px-8 py-4 text-lg font-semibold text-ink hover:bg-hot-2">Enter the library →</Link>;
  } else if (access.state === "closed") {
    cta = <p className="rounded-2xl border border-line bg-ink/70 px-5 py-4 text-paper/90">You&apos;re subscribed. The library opens very soon. We&apos;ll email you the moment it does.</p>;
  } else {
    cta = <a href="#plans" className="rounded-full bg-hot px-8 py-4 text-lg font-semibold text-ink hover:bg-hot-2">Subscribe to watch</a>;
  }

  return (
    <>
      {/* Safe-for-work artwork only on this page; explicit thumbnails live inside the library. */}
      <section className="relative overflow-hidden border-b border-line grain">
        <div className="absolute inset-0 poster opacity-80" aria-hidden />
        <div className="relative mx-auto flex min-h-[70vh] max-w-7xl flex-col justify-end px-4 pb-14 pt-24 sm:px-6">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-gold">Subscribers only · 18+</p>
          <h1 className="display text-7xl sm:text-9xl">
            Watch <span className="text-hot">Now</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-paper/85 sm:text-xl">
            Follow Hotshot as he travels the world. The full, uncensored collection, streaming on his own platform.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">{cta}</div>
          {user && access.state !== "ok" && <p className="mt-4 text-sm text-mute">Logged in as {user.email}</p>}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-4 px-4 pt-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        {perks.map(([t, d]) => (
          <div key={t} className="rounded-2xl border border-line bg-ink-2 p-6">
            <h2 className="display text-2xl">{t}</h2>
            <p className="mt-2 text-mute">{d}</p>
          </div>
        ))}
      </section>

      <section id="plans" className="mx-auto max-w-4xl scroll-mt-24 px-4 pt-16 sm:px-6">
        <h2 className="display text-center text-5xl">Subscribe</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {[
            { name: "Monthly", price: monthly, per: "/month", note: "Cancel any time" },
            { name: "Annual", price: annual, per: "/year", note: "Best value" },
          ].map((p) => (
            <div key={p.name} className="flex flex-col rounded-3xl border border-line bg-ink-2 p-7">
              <h3 className="display text-3xl">{p.name}</h3>
              <p className="mt-2 text-3xl font-bold">{p.price ? <>{p.price}<span className="text-base font-normal text-mute">{p.per}</span></> : <span className="text-xl text-mute">Price coming soon</span>}</p>
              <p className="mt-1 text-sm text-mute">{p.note}</p>
              {/* Hosted checkout (CCBill/Segpay) plugs in here once the merchant account is approved. */}
              <button disabled className="mt-6 cursor-not-allowed rounded-full bg-hot/40 px-6 py-3 font-semibold text-ink">Payments opening soon</button>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-mute">
          Secure checkout by a third-party processor. Discreet billing. See <Link href="/refunds" className="underline">refunds &amp; cancellation</Link>.
          {access.state === "anonymous" && <> <Link href="/signup?next=/watch" className="underline">Register now</Link> and we&apos;ll email you when payments open.</>}
        </p>
      </section>
    </>
  );
}
