export const inputCls =
  "w-full rounded-xl border border-line bg-ink px-4 py-3 outline-none placeholder:text-mute/70 focus:border-hot";
export const btnCls =
  "w-full rounded-full bg-hot px-6 py-3 font-semibold text-ink hover:bg-hot-2 disabled:opacity-60 transition-colors";

export function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium">{label}</span>
      {children}
    </label>
  );
}

export function Notice({ state }: { state: { ok: boolean; message: string } | null }) {
  if (!state) return null;
  return (
    <p role={state.ok ? "status" : "alert"} className={`rounded-xl px-4 py-3 text-sm ${state.ok ? "border border-hot/40 bg-hot/10" : "border border-hot-2/40 text-hot-2"}`}>
      {state.message}
    </p>
  );
}

export function AuthShell({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <h1 className="display text-5xl">{title}</h1>
      {subtitle && <p className="mt-3 text-mute">{subtitle}</p>}
      <div className="mt-8 rounded-3xl border border-line bg-ink-2 p-6 sm:p-8">{children}</div>
    </div>
  );
}
