"use client";
import Link from "next/link";
import { useActionState } from "react";
import {
  requestPasswordReset, signIn, signUp, updateDisplayName, updatePassword, type FormState,
} from "@/app/actions";
import { btnCls, Field, inputCls, Notice } from "./ui";

export function LoginForm({ next, error }: { next?: string; error?: string }) {
  const [state, action, pending] = useActionState<FormState, FormData>(signIn, error ? { ok: false, message: error } : null);
  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="next" value={next ?? "/account"} />
      <Field label="Email"><input name="email" type="email" required autoComplete="email" className={inputCls} /></Field>
      <Field label="Password"><input name="password" type="password" required autoComplete="current-password" className={inputCls} /></Field>
      <Notice state={state} />
      <button disabled={pending} className={btnCls}>{pending ? "Logging in…" : "Login"}</button>
      <div className="flex justify-between text-sm text-mute">
        <Link href="/forgot-password" className="hover:text-paper">Forgot password?</Link>
        <Link href={`/signup${next ? `?next=${encodeURIComponent(next)}` : ""}`} className="hover:text-paper">New here? Register</Link>
      </div>
    </form>
  );
}

export function SignupForm({ next }: { next?: string }) {
  const [state, action, pending] = useActionState<FormState, FormData>(signUp, null);
  if (state?.ok) return <Notice state={state} />;
  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="next" value={next ?? "/account"} />
      <Field label="Display name (optional)"><input name="display_name" maxLength={40} autoComplete="nickname" className={inputCls} /></Field>
      <Field label="Email"><input name="email" type="email" required autoComplete="email" className={inputCls} /></Field>
      <Field label="Password (8+ characters)"><input name="password" type="password" required minLength={8} autoComplete="new-password" className={inputCls} /></Field>
      <label className="flex gap-3 text-sm text-mute">
        <input type="checkbox" name="terms" required className="mt-1 accent-[var(--color-hot)]" />
        <span>I agree to the <Link href="/terms" className="underline">Terms</Link> and <Link href="/privacy" className="underline">Privacy Policy</Link>.</span>
      </label>
      <Notice state={state} />
      <button disabled={pending} className={btnCls}>{pending ? "Creating account…" : "Register"}</button>
      <p className="text-center text-sm text-mute">Already have an account? <Link href={`/login${next ? `?next=${encodeURIComponent(next)}` : ""}`} className="underline hover:text-paper">Login</Link></p>
    </form>
  );
}

export function ForgotForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(requestPasswordReset, null);
  if (state?.ok) return <Notice state={state} />;
  return (
    <form action={action} className="space-y-4">
      <Field label="Email"><input name="email" type="email" required autoComplete="email" className={inputCls} /></Field>
      <Notice state={state} />
      <button disabled={pending} className={btnCls}>{pending ? "Sending…" : "Send reset link"}</button>
    </form>
  );
}

export function PasswordForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(updatePassword, null);
  return (
    <form action={action} className="space-y-4">
      <Field label="New password (8+ characters)"><input name="password" type="password" required minLength={8} autoComplete="new-password" className={inputCls} /></Field>
      <Notice state={state} />
      <button disabled={pending} className={btnCls}>{pending ? "Saving…" : "Update password"}</button>
    </form>
  );
}

export function DisplayNameForm({ current }: { current: string }) {
  const [state, action, pending] = useActionState<FormState, FormData>(updateDisplayName, null);
  return (
    <form action={action} className="flex flex-col gap-2 sm:flex-row sm:items-end">
      <div className="flex-1"><Field label="Display name"><input name="display_name" defaultValue={current} maxLength={40} className={inputCls} /></Field></div>
      <button disabled={pending} className="rounded-full border border-line px-5 py-3 font-semibold hover:border-paper/60 disabled:opacity-60">{pending ? "Saving…" : "Save"}</button>
      {state && <span className={`text-sm ${state.ok ? "text-mute" : "text-hot-2"}`}>{state.message}</span>}
    </form>
  );
}
