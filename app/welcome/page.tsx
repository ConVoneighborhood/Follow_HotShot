import type { Metadata } from "next";
import Link from "next/link";
import { GateBackdrop } from "@/components/gate-backdrop";
import { GateLogin, GateSignup } from "@/components/forms/gate-forms";
import { AppleButton, GoogleButton, OrDivider } from "@/components/forms/google-button";
import { providersReady } from "@/lib/auth-providers";

export const metadata: Metadata = { title: "Sign up or log in", robots: { index: false, follow: false } };

export default async function WelcomePage({ searchParams }: { searchParams: Promise<{ next?: string; mode?: string; error?: string }> }) {
  const [{ next, mode, error }, providers] = await Promise.all([searchParams, providersReady()]);
  const login = mode === "login" || error === "link";
  const dest = next ?? "/";
  const q = (m: string) => `/welcome?mode=${m}${next ? `&next=${encodeURIComponent(next)}` : ""}`;

  return (
    // Full screen: the site stays hidden behind the blur until they're signed in.
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <GateBackdrop />
      <div className="relative flex min-h-full flex-col items-center justify-center px-5 py-10">
        <div className="w-full max-w-[360px] rounded-2xl bg-white px-6 pb-7 pt-6 text-neutral-900 shadow-[0_30px_80px_rgba(0,0,0,0.55)] sm:px-8">
          <p className="display text-lg tracking-wide">
            Follow <span className="text-hot">Hotshot</span>
          </p>
          <h1 className="mt-5 text-[28px] font-bold leading-tight">{login ? "Log In" : "Sign Up"}</h1>
          <p className="mt-1 text-sm text-neutral-500">{login ? "Welcome back." : "Free account. Takes 10 seconds."}</p>

          <div className="mt-6">
            <div className="space-y-3">
              <GoogleButton light ready={providers.google} next={dest} />
              <AppleButton light ready={providers.apple} next={dest} />
            </div>
            <OrDivider light />
            {login ? (
              <GateLogin next={dest} error={error === "link" ? "That link has expired or was already used. Log in below." : undefined} />
            ) : (
              <GateSignup next={dest} />
            )}
          </div>

          <p className="mt-5 text-center text-sm text-neutral-600">
            {login ? "New here? " : "Already have an account? "}
            <Link href={q(login ? "signup" : "login")} className="font-semibold text-hot underline">
              {login ? "Sign up" : "Log in"}
            </Link>
          </p>
        </div>

        <Link href={dest} className="mt-5 rounded-full bg-black/50 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur hover:bg-black/70">
          Continue without an account ›
        </Link>
        <p className="mt-4 text-center text-xs text-white/70">
          18+ only. <Link href="/terms" className="underline">Terms</Link> · <Link href="/privacy" className="underline">Privacy</Link>
        </p>
      </div>
    </div>
  );
}
