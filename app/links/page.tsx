import type { Metadata } from "next";
import Link from "next/link";
import { site, withUtm } from "@/lib/site";
import { EmailSignup } from "@/components/email-signup";

export const metadata: Metadata = { title: "Links", description: `Every official ${site.name} link in one place.` };

// Branded link page (replaces Linktree). Point every bio link here: /links?utm_source=instagram etc.
export default function LinksPage() {
  const internal = [
    { href: "/vlogs", label: "Watch the latest vlogs" },
    { href: "/live", label: "Live schedule" },
    { href: "/join", label: "Become a Member" },
    { href: "/shop", label: "Shop merch" },
  ];
  const socials = site.socials.filter((s) => s.href);
  return (
    <div className="relative mx-auto max-w-md px-4 py-14">
      <div className="text-center">
        {/* TODO(brand): profile photo */}
        <div className="poster mx-auto h-24 w-24 rounded-full ring-2 ring-hot" aria-hidden />
        <h1 className="display mt-5 text-5xl">{site.name}</h1>
        <p className="mt-2 text-mute">{site.tagline}</p>
      </div>
      <ul className="mt-8 space-y-3">
        {internal.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="block rounded-2xl bg-paper px-5 py-4 text-center font-semibold text-ink hover:bg-gold">{l.label}</Link>
          </li>
        ))}
        {socials.map((s) => (
          <li key={s.label}>
            <a href={withUtm(s.href, s.channel, "social", "linkpage")} target="_blank" rel="noopener noreferrer" className="block rounded-2xl border border-line px-5 py-4 text-center font-semibold hover:border-paper/60">
              {s.label}
            </a>
          </li>
        ))}
      </ul>
      <div className="mt-8">
        <p className="mb-2 text-center text-sm font-semibold">Get new drops by email</p>
        <EmailSignup source="links" />
      </div>
    </div>
  );
}
