import type { Metadata } from "next";
import Link from "next/link";
import { FilmStill } from "@/components/film-still";
import { LoginForm, SignupForm } from "@/components/forms/auth-forms";
import { GoogleButton, OrDivider } from "@/components/forms/google-button";
import { googleAuthEnabled } from "@/lib/site";

export const metadata: Metadata = { title: "Sign up or log in", robots: { index: false, follow: false } };

export default async function WelcomePage({ searchParams }: { searchParams: Promise<{ next?: string; mode?: string; error?: string }> }) {
  const { next, mode, error } = await searchParams;
  const login = mode === "login" || error === "link";
  const q = (m: string) => `/welcome?mode=${m}${next ? `&next=${encodeURIComponent(next)}` : ""}`;

  return (
    // Full screen: the site stays hidden behind the blur until they're signed in.
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <FilmStill blurred fixed />
      <div className="relative flex min-h-full flex-col items-center justify-center px-4 py-[10vh]">
        <p className="display text-center text-4xl sm:text-5xl">
          Follow <span className="text-hot">Hotshot</span>
        </p>
        <p className="mt-3 max-w-md text-center text-lg text-paper/85">
          {login ? "Welcome back. Log in to see everything." : "Sign up free with your email to see everything."}
        </p>

        <div className="mt-8 w-full max-w-md rounded-3xl border border-white/10 bg-ink/60 p-6 shadow-2xl backdrop-blur-md sm:p-8">
          <div role="tablist" className="mb-6 grid grid-cols-2 rounded-full bg-ink p-1 text-sm font-semibold">
            <Link role="tab" aria-selected={!login} href={q("signup")} className={`rounded-full py-2.5 text-center ${!login ? "bg-hot text-ink" : "text-mute hover:text-paper"}`}>
              Sign up
            </Link>
            <Link role="tab" aria-selected={login} href={q("login")} className={`rounded-full py-2.5 text-center ${login ? "bg-hot text-ink" : "text-mute hover:text-paper"}`}>
              Log in
            </Link>
          </div>

          {googleAuthEnabled && (
            <>
              <GoogleButton next={next ?? "/"} label={login ? "Log in with Google" : "Sign up with Google"} />
              <OrDivider />
            </>
          )}
          {login ? <LoginForm next={next ?? "/"} error={error === "link" ? "That link has expired or was already used. Log in or request a new one." : undefined} /> : <SignupForm next={next ?? "/"} />}
        </div>

        <p className="mt-6 text-center text-xs text-mute">
          18+ only. <Link href="/terms" className="underline">Terms</Link> · <Link href="/privacy" className="underline">Privacy</Link>
        </p>
      </div>
    </div>
  );
}
