"use client";
import Link from "next/link";
import { useActionState } from "react";
import { signIn, signUp, type FormState } from "@/app/actions";

// Compact, light-card versions of the login / sign-up forms, for the sign-up wall.
const pill =
  "w-full rounded-full bg-neutral-100 px-5 py-3.5 text-[15px] text-neutral-900 outline-none ring-1 ring-transparent placeholder:text-neutral-500 focus:bg-white focus:ring-hot";
const btn = "w-full rounded-full bg-hot py-3.5 text-base font-bold text-white hover:bg-[#e94e15] disabled:opacity-60 transition-colors";

function Msg({ state }: { state: FormState }) {
  if (!state) return null;
  return (
    <p role={state.ok ? "status" : "alert"} className={`rounded-xl px-4 py-2.5 text-sm ${state.ok ? "bg-green-50 text-green-800" : "bg-red-50 text-red-700"}`}>
      {state.message}
    </p>
  );
}

export function GateLogin({ next, error }: { next: string; error?: string }) {
  const [state, action, pending] = useActionState<FormState, FormData>(signIn, error ? { ok: false, message: error } : null);
  return (
    <form action={action} className="space-y-3">
      <input type="hidden" name="next" value={next} />
      <label className="sr-only" htmlFor="g-login">Username or email</label>
      <input id="g-login" name="login" type="text" required autoComplete="username" autoCapitalize="none" spellCheck={false} placeholder="Username or email" className={pill} />
      <label className="sr-only" htmlFor="g-pass">Password</label>
      <input id="g-pass" name="password" type="password" required autoComplete="current-password" placeholder="Password" className={pill} />
      <p className="px-1 pt-1 text-sm text-neutral-600">
        Forgot your <Link href="/forgot-password" className="font-semibold text-blue-700 underline">password</Link>?
      </p>
      <Msg state={state} />
      <div className="pt-2">
        <button disabled={pending} className={btn}>{pending ? "Logging in…" : "Log In"}</button>
      </div>
    </form>
  );
}

export function GateSignup({ next }: { next: string }) {
  const [state, action, pending] = useActionState<FormState, FormData>(signUp, null);
  if (state?.ok) return <Msg state={state} />;
  return (
    <form action={action} className="space-y-3">
      <input type="hidden" name="next" value={next} />
      <label className="sr-only" htmlFor="g-user">Username</label>
      <input id="g-user" name="username" type="text" required minLength={3} maxLength={20} pattern="[A-Za-z0-9_.]{3,20}" title="3–20 letters, numbers, dots or underscores" autoComplete="username" autoCapitalize="none" spellCheck={false} placeholder="Username" className={pill} />
      <label className="sr-only" htmlFor="g-email">Email</label>
      <input id="g-email" name="email" type="email" required autoComplete="email" placeholder="Email (for password resets)" className={pill} />
      <label className="sr-only" htmlFor="g-pass">Password</label>
      <input id="g-pass" name="password" type="password" required minLength={8} autoComplete="new-password" placeholder="Password (8+ characters)" className={pill} />
      <label className="flex gap-2.5 px-1 pt-1 text-sm text-neutral-600">
        <input type="checkbox" name="terms" required className="mt-0.5 h-4 w-4 accent-[var(--color-hot)]" />
        <span>
          I&apos;m 18+ and agree to the <Link href="/terms" className="underline">Terms</Link> and{" "}
          <Link href="/privacy" className="underline">Privacy Policy</Link>.
        </span>
      </label>
      <Msg state={state} />
      <div className="pt-2">
        <button disabled={pending} className={btn}>{pending ? "Creating account…" : "Sign Up"}</button>
      </div>
    </form>
  );
}
