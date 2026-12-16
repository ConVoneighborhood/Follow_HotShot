import type { Metadata } from "next";
import { getProducts } from "@/lib/content";
import { PageHero } from "@/components/page-hero";
import { formatPrice, site, withUtm } from "@/lib/site";

export const revalidate = 60;
export const metadata: Metadata = { title: "Shop" };

export default async function ShopPage() {
  const products = await getProducts();
  const ig = withUtm(`https://www.instagram.com/${site.instagram}`, "site", "referral", "shop");
  return (
    <>
      <PageHero eyebrow="Merch" title="Shop">
        Official Follow Hotshot merch. You&apos;ll also find these tagged on Instagram{" "}
        <a href={ig} target="_blank" rel="noopener noreferrer" className="text-paper underline">@{site.instagram}</a>.
      </PageHero>
      <div className="mx-auto max-w-7xl px-4 pt-12 sm:px-6">
        {products.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-line p-10 text-center text-mute">
            The first drop is being finalized. Follow{" "}
            <a href={ig} target="_blank" rel="noopener noreferrer" className="text-paper underline">@{site.instagram}</a> to see it first.
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <article key={p.id} className="overflow-hidden rounded-2xl border border-line bg-ink-2">
                <div className="poster aspect-square">
                  {p.image_url && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={p.image_url} alt={p.name} className="h-full w-full object-cover" loading="lazy" />
                  )}
                </div>
                <div className="p-5">
                  <div className="flex items-baseline justify-between gap-3">
                    <h2 className="font-semibold">{p.name}</h2>
                    {formatPrice(p.price_cents) && <span className="text-gold">{formatPrice(p.price_cents)}</span>}
                  </div>
                  {p.description && <p className="mt-2 text-sm text-mute">{p.description}</p>}
                  {p.buy_url && (
                    <a href={withUtm(p.buy_url, "site", "referral", "shop")} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block rounded-full bg-hot px-5 py-2.5 text-sm font-semibold text-ink hover:bg-hot-2">
                      Buy
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
