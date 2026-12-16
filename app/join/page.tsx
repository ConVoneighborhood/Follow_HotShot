import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { formatPrice, site } from "@/lib/site";

export const metadata: Metadata = { title: "Join" };

function Check({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-3">
      <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-hot" aria-hidden />
      <span>{children}</span>
    </li>
  );
}

export default function JoinPage() {
  const monthly = formatPrice(site.prices.memberMonthly);
  const annual = formatPrice(site.prices.memberAnnual);
  return (
    <>
      <PageHero eyebrow="Membership" title="Join">
        Watch free, or go Member for every full series. Cancel any time.
      </PageHero>
      <div className="mx-auto grid max-w-6xl gap-6 px-4 pt-12 sm:px-6 lg:grid-cols-3">
        <div className="flex flex-col rounded-3xl border border-line bg-ink-2 p-7">
          <h2 className="display text-4xl">Free</h2>
          <p className="mt-1 text-mute">$0, forever</p>
          <ul className="mt-6 flex-1 space-y-3">
            <Check>Vlog and travel clips</Check>
            <Check>Animation and music</Check>
            <Check>Live schedule</Check>
            <Check>Email alerts for new drops</Check>
          </ul>
          <Link href="/signup" className="mt-8 rounded-full border border-paper/40 px-6 py-3 text-center font-semibold hover:border-paper">Create free account</Link>
        </div>

        <div className="relative flex flex-col rounded-3xl border-2 border-hot bg-ink-2 p-7">
          <span className="absolute -top-3 left-7 rounded-full bg-hot px-3 py-1 text-xs font-bold uppercase tracking-wide text-ink">Most popular</span>
          <h2 className="display text-4xl">Member</h2>
          <p className="mt-1 text-mute">
            {monthly ? `${monthly}/month` : "Price coming soon"}
            {annual && ` · ${annual}/year`}
          </p>
          <ul className="mt-6 flex-1 space-y-3">
            <Check>Everything in Free</Check>
            <Check>Full vlog and travel series</Check>
            <Check>Behind the scenes</Check>
            <Check>Member live streams and replays</Check>
            <Check>No ads</Check>
          </ul>
          {/* Checkout (CCBill/Segpay hosted) is wired up in phase 3. */}
          <Link href="/signup?plan=member" className="mt-8 rounded-full bg-hot px-6 py-3 text-center font-semibold text-ink hover:bg-hot-2">
            Get early access
          </Link>
          <p className="mt-3 text-center text-xs text-mute">Payments open soon. Create an account now and we&apos;ll email you when they do.</p>
        </div>

        <div className="flex flex-col rounded-3xl border border-line bg-ink-2 p-7">
          <h2 className="display text-4xl">VIP</h2>
          <p className="mt-1 text-mute">18+ only · coming later</p>
          <ul className="mt-6 flex-1 space-y-3 text-mute">
            <Check>Everything in Member</Check>
            <Check>VIP-only library and live streams</Check>
            <Check>Pay-per-view events</Check>
            <Check>Direct messages</Check>
          </ul>
          <p className="mt-8 rounded-2xl border border-line p-4 text-sm text-mute">
            VIP requires age verification (18+) and isn&apos;t open yet.
          </p>
        </div>
      </div>
      <div className="mx-auto max-w-3xl px-4 pt-12 text-center text-sm text-mute sm:px-6">
        Subscriptions renew automatically until cancelled. See the <Link href="/refunds" className="underline">refund &amp; cancellation policy</Link> and <Link href="/terms" className="underline">terms</Link>.
      </div>
    </>
  );
}
