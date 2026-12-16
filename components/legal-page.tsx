import Link from "next/link";
import { site } from "@/lib/site";

export function LegalPage({ title, updated = "December 16, 2026", children }: { title: string; updated?: string; children: React.ReactNode }) {
  return (
    <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-hot">Legal</p>
      <h1 className="display mt-2 text-5xl sm:text-6xl">{title}</h1>
      <p className="mt-3 text-sm text-mute">Last updated {updated}</p>
      {/* TODO(legal): remove this banner once the attorney has signed off on the final text. */}
      <div className="mt-6 rounded-xl border border-gold/40 bg-gold/10 px-4 py-3 text-sm text-gold">
        Draft pending legal review. Final terms will be posted before paid memberships open.
      </div>
      <div className="prose-legal mt-8">{children}</div>
      <p className="mt-12 text-sm text-mute">
        Questions? {site.contactEmail ? <a href={`mailto:${site.contactEmail}`} className="underline">{site.contactEmail}</a> : <Link href="/report" className="underline">Contact us through the report form</Link>}.
      </p>
    </article>
  );
}
