import Link from "next/link";
import { Logo } from "./logo";
import { mainNav } from "@/lib/site";
import { getUser } from "@/lib/auth";

export async function Header() {
  const user = await getUser();
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-ink/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-4 sm:px-6">
        <Logo />
        <nav aria-label="Main" className="hidden lg:flex items-center gap-5 text-sm text-mute">
          {mainNav.filter((n) => n.href !== "/watch").map((n) => (
            <Link key={n.href} href={n.href} className="hover:text-paper transition-colors">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2 text-sm">
          {user ? (
            <Link href="/account" className="rounded-full border border-line px-4 py-2 hover:border-paper/60">
              Account
            </Link>
          ) : (
            <Link href="/welcome?mode=login" className="hidden sm:inline-block rounded-full border border-line px-4 py-2 hover:border-paper/60">
              Login / Register
            </Link>
          )}
          <Link href="/watch" className="whitespace-nowrap rounded-full bg-hot px-4 py-2 font-semibold text-ink hover:bg-hot-2 transition-colors">
            Watch Now
          </Link>
          <details className="relative lg:hidden">
            <summary className="list-none cursor-pointer rounded-full border border-line px-3 py-2" aria-label="Menu">
              Menu
            </summary>
            <nav aria-label="Mobile" className="absolute right-0 mt-2 w-52 rounded-xl border border-line bg-ink-2 p-2 shadow-2xl">
              {mainNav.map((n) => (
                <Link key={n.href} href={n.href} className="block rounded-lg px-3 py-2 hover:bg-ink-3">
                  {n.label}
                </Link>
              ))}
              {!user && (
                <Link href="/welcome?mode=login" className="block rounded-lg px-3 py-2 hover:bg-ink-3">
                  Login / Register
                </Link>
              )}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
