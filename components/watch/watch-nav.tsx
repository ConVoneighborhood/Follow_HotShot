import Link from "next/link";

const tabs = [
  { key: "home", label: "Home", href: "/watch" },
  { key: "premium", label: "Premium", href: "/watch/premium" },
  { key: "downloads", label: "Downloads", href: "/watch/downloads" },
  { key: "my-list", label: "My List", href: "/watch/my-list" },
] as const;

/** Netflix-style chip bar under the site header, on every /watch page. */
export function WatchNav({ active, collections = [] }: { active: (typeof tabs)[number]["key"] | "search" | "none"; collections?: string[] }) {
  const chip = (on: boolean) =>
    `shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${on ? "border-paper bg-paper text-ink" : "border-white/25 text-paper hover:border-white/60"}`;
  return (
    <div className="sticky top-16 z-30 border-b border-line/60 bg-ink/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto px-4 py-3 sm:px-6 [scrollbar-width:none]">
        {tabs.map((t) => (
          <Link key={t.key} href={t.href} aria-current={active === t.key ? "page" : undefined} className={chip(active === t.key)}>
            {t.label}
          </Link>
        ))}
        {collections.length > 0 && (
          <details className="relative shrink-0">
            <summary className={`${chip(false)} flex cursor-pointer list-none items-center gap-1.5`}>
              Categories <span aria-hidden className="text-xs">▼</span>
            </summary>
            <div className="fixed left-4 right-4 mt-2 max-w-xs rounded-xl border border-line bg-ink-2 p-2 shadow-2xl sm:absolute sm:left-0 sm:right-auto sm:w-64">
              {collections.map((c) => (
                <Link key={c} href={`/watch/premium?c=${encodeURIComponent(c)}`} className="block rounded-lg px-3 py-2 text-sm hover:bg-ink-3">
                  {c}
                </Link>
              ))}
            </div>
          </details>
        )}
        <Link href="/watch/search" aria-label="Search" className={`ml-auto ${chip(active === "search")} flex items-center gap-2`}>
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
          <span className="hidden sm:inline">Search</span>
        </Link>
      </div>
    </div>
  );
}
