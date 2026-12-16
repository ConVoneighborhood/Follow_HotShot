"use client";
import { useActionState } from "react";
import { subscribe, type FormState } from "@/app/actions";

export function EmailSignup({ source, large = false }: { source: string; large?: boolean }) {
  const [state, action, pending] = useActionState<FormState, FormData>(subscribe, null);
  if (state?.ok) {
    return <p className="rounded-xl border border-hot/40 bg-hot/10 px-4 py-3 text-sm" role="status">{state.message}</p>;
  }
  return (
    <form action={action} className="flex flex-col gap-2 sm:flex-row">
      <input type="hidden" name="source" value={source} />
      <label className="sr-only" htmlFor={`email-${source}`}>Email address</label>
      <input
        id={`email-${source}`}
        name="email"
        type="email"
        required
        autoComplete="email"
        placeholder="you@email.com"
        className={`flex-1 rounded-full border border-line bg-ink px-5 ${large ? "py-4 text-lg" : "py-3"} outline-none placeholder:text-mute/70 focus:border-hot`}
      />
      <button
        disabled={pending}
        className={`rounded-full bg-paper px-6 ${large ? "py-4 text-lg" : "py-3"} font-semibold text-ink hover:bg-gold disabled:opacity-60 transition-colors`}
      >
        {pending ? "Adding…" : "Sign me up"}
      </button>
      {state && !state.ok && <p className="text-sm text-hot-2 sm:basis-full" role="alert">{state.message}</p>}
    </form>
  );
}
