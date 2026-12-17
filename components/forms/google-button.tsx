"use client";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

type Provider = "google" | "apple";
const NAMES: Record<Provider, string> = { google: "Google", apple: "Apple" };

export function GoogleButton(props: { next?: string; label?: string; light?: boolean; ready?: boolean }) {
  return <OAuthButton provider="google" {...props} />;
}

export function AppleButton(props: { next?: string; label?: string; light?: boolean; ready?: boolean }) {
  return <OAuthButton provider="apple" {...props} />;
}

function OAuthButton({ provider, next = "/account", label, light = false, ready = true }: { provider: Provider; next?: string; label?: string; light?: boolean; ready?: boolean }) {
  const name = NAMES[provider];
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  async function go() {
    if (!ready) {
      setError(`${name} sign-in is being switched on. Use a username and password for now.`);
      return;
    }
    setBusy(true);
    setError(null);
    const supabase = createClient();
    const safe = next.startsWith("/") && !next.startsWith("//") ? next : "/account";
    const { error } = await supabase.auth.signInWithOAuth({
      provider,
      options: { redirectTo: `${window.location.origin}/auth/confirm?next=${encodeURIComponent(safe)}` },
    });
    if (error) {
      setError(`${name} sign-in isn't available right now. Use a username and password instead.`);
      setBusy(false);
    }
  }
  return (
    <div>
      <button
        type="button"
        onClick={go}
        disabled={busy}
        className={`flex w-full items-center justify-center gap-3 whitespace-nowrap rounded-full font-semibold disabled:opacity-60 ${light ? "border border-neutral-300 bg-white px-4 py-3.5 text-[15px] text-neutral-800 hover:bg-neutral-50" : "bg-paper px-6 py-3 text-ink hover:bg-white"}`}
      >
        {provider === "google" ? (
                  <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden>
          <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.8 1.1 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/>
          <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3 0 5.8 1.1 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/>
          <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/>
          <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/>
        </svg>
        ) : (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M16.37 12.62c-.02-2.3 1.88-3.4 1.96-3.46-1.07-1.56-2.73-1.78-3.32-1.8-1.41-.14-2.76.83-3.48.83-.72 0-1.82-.81-3-.79-1.54.02-2.96.9-3.76 2.27-1.6 2.78-.41 6.9 1.15 9.16.76 1.1 1.67 2.34 2.86 2.3 1.15-.05 1.58-.74 2.97-.74 1.39 0 1.78.74 2.99.72 1.24-.02 2.02-1.12 2.77-2.23.87-1.28 1.23-2.52 1.25-2.58-.03-.01-2.39-.92-2.41-3.65zM14.1 5.86c.63-.77 1.06-1.83.94-2.9-.91.04-2.02.61-2.67 1.37-.58.67-1.1 1.76-.96 2.8 1.02.08 2.06-.52 2.69-1.27z"/></svg>
        )}
        {busy ? `Opening ${name}…` : label ?? `Continue with ${name}`}
      </button>
      {error && <p className={`mt-2 text-sm ${light ? "text-red-700" : "text-hot-2"}`} role="alert">{error}</p>}
    </div>
  );
}

export function OrDivider({ light = false }: { light?: boolean }) {
  return light ? (
    <div className="my-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-widest text-neutral-400">
      <span className="h-px flex-1 bg-neutral-200" /> or <span className="h-px flex-1 bg-neutral-200" />
    </div>
  ) : (
    <div className="my-6 flex items-center gap-3 text-xs uppercase tracking-widest text-mute">
      <span className="h-px flex-1 bg-line" /> or use email <span className="h-px flex-1 bg-line" />
    </div>
  );
}
