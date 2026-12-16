"use client";
import { useState } from "react";
import type { Variant } from "@/lib/content";

const fmt = (c: number | null) =>
  c == null ? null : new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(c / 100);

export function VariantPicker({ variants, fallbackUrl }: { variants: Variant[]; fallbackUrl: string | null }) {
  const [id, setId] = useState(variants[0]?.id);
  const selected = variants.find((v) => v.id === id);
  const url = selected?.buy_url ?? fallbackUrl;

  return (
    <div>
      {variants.length > 0 && (
        <fieldset>
          <legend className="mb-3 text-sm font-semibold">Choose a format</legend>
          <div className="grid gap-3 sm:grid-cols-3">
            {variants.map((v) => (
              <label
                key={v.id}
                className={`cursor-pointer rounded-2xl border p-4 transition ${id === v.id ? "border-hot bg-hot/10" : "border-line hover:border-paper/40"}`}
              >
                <input type="radio" name="variant" value={v.id} checked={id === v.id} onChange={() => setId(v.id)} className="sr-only" />
                <span className="block font-semibold">{v.label}</span>
                <span className="block text-sm text-mute">{v.kind === "digital" ? "Instant download" : "Printed & shipped"}</span>
                {fmt(v.price_cents) && <span className="mt-2 block text-gold">{fmt(v.price_cents)}</span>}
              </label>
            ))}
          </div>
        </fieldset>
      )}
      {url ? (
        <a href={url} target="_blank" rel="noopener noreferrer" className="mt-6 inline-block w-full rounded-full bg-hot px-8 py-4 text-center text-lg font-semibold text-ink hover:bg-hot-2 sm:w-auto">
          Buy {selected ? selected.label : "now"}
          {selected && fmt(selected.price_cents) ? ` · ${fmt(selected.price_cents)}` : ""}
        </a>
      ) : (
        <p className="mt-6 rounded-xl border border-line px-4 py-3 text-mute">Available soon.</p>
      )}
    </div>
  );
}
