import type { Metadata } from "next";
import { confirmAdult } from "./actions";
import { LeaveButton } from "./leave-button";
import { RTA_LABEL } from "@/lib/adult";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Are you 18 or older?",
  robots: { index: false, follow: false },
  other: { rating: RTA_LABEL },
};

export default async function AgePage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  return (
    // Covers the whole screen, so nothing else on the site shows until they answer.
    <div className="fixed inset-0 z-50 overflow-y-auto bg-ink">
      <div className="absolute inset-0 poster opacity-60" aria-hidden />
      <div className="relative mx-auto flex min-h-full max-w-xl flex-col items-center justify-center px-5 py-12 text-center">
        <p className="display text-3xl">
          Follow <span className="text-hot">Hotshot</span>
        </p>
        <div className="mt-8 flex h-20 w-20 items-center justify-center rounded-full border-2 border-hot display text-3xl text-hot">18+</div>
        <h1 className="display mt-6 text-5xl sm:text-6xl">Are you 18 or older?</h1>
        <p className="mt-5 text-paper/85">
          {site.name} contains content intended for adults only. You must be at least 18 years old (or the age of majority where
          you live) to enter.
        </p>

        <div className="mt-10 grid w-full gap-4 sm:grid-cols-2">
          <form action={confirmAdult}>
            <input type="hidden" name="next" value={next ?? "/"} />
            <button className="w-full rounded-full bg-hot px-6 py-5 text-lg font-semibold text-ink hover:bg-hot-2">
              I&apos;m 18 or older
              <span className="block text-sm font-normal text-ink/70">Enter the site</span>
            </button>
          </form>
          <LeaveButton />
        </div>

        <p className="mt-10 text-xs leading-relaxed text-mute">
          By entering you confirm you are 18+ and that viewing adult material is legal where you are. All material is for personal,
          non-commercial use and may not be shared or redistributed. Everyone shown is 18 or older and consented to filming and
          publication. Some locations may require ID-based age verification.
        </p>
      </div>
    </div>
  );
}
