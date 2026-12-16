import type { Metadata } from "next";
import { confirmAdult } from "../actions";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Adult content disclaimer" };

export default async function DisclaimerPage({ searchParams }: { searchParams: Promise<{ next?: string; error?: string }> }) {
  const { next, error } = await searchParams;
  return (
    <div className="relative min-h-[85vh] overflow-hidden grain">
      <div className="absolute inset-0 poster opacity-60" aria-hidden />
      <div className="relative mx-auto flex max-w-2xl flex-col px-4 py-16 sm:py-24">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border-2 border-hot display text-2xl text-hot">18+</div>
        <h1 className="display text-center text-5xl sm:text-6xl">Adult content disclaimer</h1>
        <div className="mt-8 space-y-4 rounded-3xl border border-line bg-ink/80 p-6 text-paper/90 backdrop-blur sm:p-8">
          <p>
            This area of {site.name} contains sexually explicit material intended for adults only. By entering, you confirm that you are
            at least 18 years old (or the age of majority where you live) and that viewing adult material is legal where you are.
          </p>
          <p>
            All material is for your personal, non-commercial use. It may not be shared, downloaded, distributed, reproduced or made
            public without written consent from the content owner. Unauthorized use or redistribution may result in legal action.
          </p>
          <p>
            By subscribing and entering, you take full responsibility for your actions and confirm you are choosing to view this
            content with full understanding of what it contains. If you are under 18, or adult content is prohibited where you
            live, do not proceed.
          </p>
          <p className="text-sm text-mute">
            Every person shown is 18 or older and consented to being filmed and to publication. Some locations may also require
            ID-based age verification before viewing.
          </p>

          <form action={confirmAdult} className="space-y-4 pt-2">
            <input type="hidden" name="next" value={next ?? "/watch"} />
            <label className="flex items-start gap-3 rounded-2xl border border-line p-4">
              <input type="checkbox" name="confirm" required className="mt-1 h-5 w-5 accent-[var(--color-hot)]" />
              <span className="font-semibold">I am 18 years of age or older and I agree to the terms above.</span>
            </label>
            {error === "confirm" && <p className="text-sm text-hot-2" role="alert">Tick the box to confirm you are 18 or older.</p>}
            <div className="flex flex-col gap-3 sm:flex-row">
              <button className="flex-1 rounded-full bg-hot px-6 py-4 text-lg font-semibold text-ink hover:bg-hot-2">I&apos;m 18+ · Enter</button>
              <a href="https://www.google.com" className="flex-1 rounded-full border border-paper/40 px-6 py-4 text-center text-lg font-semibold hover:border-paper">
                Leave
              </a>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
