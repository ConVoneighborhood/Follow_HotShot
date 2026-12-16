import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = { title: "Bio" };

// TODO(brand): replace with Follow Hotshot's real bio and photo.
export default function BioPage() {
  return (
    <>
      <PageHero eyebrow="About" title="Bio">Traveler, creator, author and musician.</PageHero>
      <div className="mx-auto grid max-w-5xl gap-10 px-4 pt-12 sm:px-6 md:grid-cols-[1fr_1.4fr]">
        <div className="poster aspect-[4/5] rounded-3xl" aria-hidden />
        <div className="space-y-4 text-lg text-paper/85">
          <p>Follow Hotshot&apos;s full bio is on its way.</p>
          <p>In the meantime, catch the latest <Link href="/vlogs" className="underline">vlogs</Link> and <Link href="/travel" className="underline">travel</Link> episodes, pick up a <Link href="/shop?c=book" className="underline">book</Link>, or join the subscribers on <Link href="/watch" className="underline">Watch Now</Link>.</p>
        </div>
      </div>
    </>
  );
}
