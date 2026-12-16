import Link from "next/link";
import { Logo } from "./logo";
import { EmailSignup } from "./email-signup";
import { legalNav, mainNav, site, withUtm } from "@/lib/site";

export function Footer() {
  const socials = site.socials.filter((s) => s.href);
  return (
    <footer className="mt-24 border-t border-line bg-ink-2">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo className="text-3xl" />
          <p className="mt-3 max-w-sm text-mute">{site.tagline}</p>
          <div className="mt-6 max-w-md">
            <p className="mb-2 text-sm font-semibold">Get new drops and live alerts by email</p>
            <EmailSignup source="footer" />
          </div>
        </div>
        <div>
          <h2 className="display text-lg text-mute">Watch</h2>
          <ul className="mt-3 space-y-2">
            {mainNav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-hot">{n.label}</Link>
              </li>
            ))}
            <li><Link href="/join" className="hover:text-hot">Membership</Link></li>
            <li><Link href="/links" className="hover:text-hot">All links</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="display text-lg text-mute">Legal</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {legalNav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="text-mute hover:text-paper">{n.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-5 text-xs text-mute sm:px-6">
          <span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
          {socials.map((s) => (
            <a key={s.label} href={withUtm(s.href, s.channel, "social", "footer")} target="_blank" rel="noopener noreferrer" className="hover:text-paper">
              {s.label}
            </a>
          ))}
          <span className="ml-auto">Site by ConVo Neighborhood</span>
        </div>
      </div>
    </footer>
  );
}
