/**
 * Brand + site config. Everything Minister Mcneece still has to send is marked TODO(brand).
 * Change it here and it updates across the site.
 */
export const site = {
  name: "Follow Hotshot",
  tagline: "Travel influencer, recording artist and entrepreneur. Uncensored, on a platform nobody can take down.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://follow-hotshot.vercel.app",
  instagram: "Followhotshots",
  /**
   * TODO(brand): background "movie still" for the sign-up wall, e.g. "/gate/hero.jpg" in /public.
   * Shown blurred until people sign up, then sharp on the home page.
   * Visitors can download the file before signing up, so keep it to underwear/lingerie, never nudity,
   * and only use people with a signed model release.
   */
  gateImage: "/brand/hotshot-green.jpg",
  // Sign-up wall background, shown blurred. Put files in /public/gate/ and list them here.
  // A video wins over photos; several photos cross-fade as a slideshow. Underwear-only shots with signed model releases.
  gateVideo: "", // e.g. "/gate/loop.mp4" (muted, loops; keep under ~8 MB)
  gateImages: ["/brand/push-the-button.jpg", "/brand/gate-model.jpg", "/brand/cover-we-gon-f.jpg", "/brand/cover-wine-ya-body.jpg"] as string[],
  contactEmail: "HotShotForBusiness@gmail.com",
  logo: "/brand/logo.png",
  // TODO(brand): fill in real profile URLs. Empty ones are hidden.
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/Followhotshots", channel: "instagram" },
    { label: "TikTok", href: "", channel: "tiktok" },
    { label: "X", href: "", channel: "x" },
    { label: "Kick", href: "", channel: "kick" },
    { label: "Twitch", href: "", channel: "twitch" },
    { label: "Discord", href: "", channel: "discord" },
    { label: "Telegram", href: "", channel: "telegram" },
  ],
  // TODO(brand): Member prices. null shows "Price coming soon".
  prices: {
    memberMonthly: null as number | null,
    memberAnnual: null as number | null,
    vipMonthly: null as number | null, // TODO(brand): subscriber price in cents, e.g. 1999
    vipAnnual: null as number | null,
  },
};

export const mainNav = [
  { href: "/watch", label: "Watch Now" },
  { href: "/vlogs", label: "Vlogs" },
  { href: "/travel", label: "Travel" },
  { href: "/animation", label: "Animation" },
  { href: "/music", label: "Music" },
  { href: "/live", label: "Live" },
  { href: "/shop", label: "Shop" },
  { href: "/bio", label: "Bio" },
];

export const legalNav = [
  { href: "/terms", label: "Terms" },
  { href: "/privacy", label: "Privacy" },
  { href: "/refunds", label: "Refunds & cancellation" },
  { href: "/dmca", label: "DMCA / takedown" },
  { href: "/report", label: "Report content" },
  { href: "/zero-tolerance", label: "Zero-tolerance policy" },
  { href: "/2257", label: "18 U.S.C. 2257" },
];

/** Add UTM tags to an outbound link so the dashboard can credit the channel. */
export function withUtm(href: string, source: string, medium = "link", campaign = "site") {
  if (!href) return href;
  try {
    const u = new URL(href);
    u.searchParams.set("utm_source", source);
    u.searchParams.set("utm_medium", medium);
    u.searchParams.set("utm_campaign", campaign);
    return u.toString();
  } catch {
    return href;
  }
}

export function formatPrice(cents: number | null | undefined) {
  if (cents == null) return null;
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(cents / 100);
}

/**
 * Google sign-in only shows once the Google provider is switched on in Supabase
 * (Authentication -> Sign In / Providers -> Google) AND NEXT_PUBLIC_GOOGLE_AUTH=on is set in Vercel.
 * Otherwise Supabase rejects it with "provider is not enabled".
 */
export const googleAuthEnabled = process.env.NEXT_PUBLIC_GOOGLE_AUTH === "on";
