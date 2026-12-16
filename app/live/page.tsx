import type { Metadata } from "next";
import { getUpcomingLive } from "@/lib/content";
import { PageHero } from "@/components/page-hero";
import { LiveList } from "@/components/live-list";
import { EmailSignup } from "@/components/email-signup";

export const revalidate = 60;
export const metadata: Metadata = { title: "Live" };

export default async function LivePage() {
  const events = await getUpcomingLive(30);
  return (
    <>
      <PageHero eyebrow="Live schedule" title="Live">
        Upcoming streams. Times shown in Eastern Time. Get an email alert 24 hours and 15 minutes before each stream.
      </PageHero>
      <div className="mx-auto max-w-4xl px-4 pt-12 sm:px-6">
        <LiveList events={events} />
        <div className="mt-10 max-w-xl">
          <p className="mb-2 text-sm font-semibold">Live alerts by email</p>
          <EmailSignup source="live" />
        </div>
      </div>
    </>
  );
}
