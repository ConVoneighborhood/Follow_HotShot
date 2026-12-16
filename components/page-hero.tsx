export function PageHero({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden border-b border-line grain">
      <div className="mx-auto max-w-7xl px-4 pb-12 pt-16 sm:px-6 sm:pt-20">
        {eyebrow && <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-hot">{eyebrow}</p>}
        <h1 className="display text-6xl sm:text-8xl">{title}</h1>
        {children && <div className="mt-5 max-w-2xl text-lg text-mute">{children}</div>}
      </div>
    </section>
  );
}

export function Section({ title, action, children }: { title: string; action?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6">
      <div className="mb-6 flex items-end justify-between gap-4">
        <h2 className="display text-3xl sm:text-4xl">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}
