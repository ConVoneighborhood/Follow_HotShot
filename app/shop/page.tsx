import type { Metadata } from "next";
import Link from "next/link";
import { fromPrice, getProducts, productCategories, type ProductCategory } from "@/lib/content";
import { PageHero } from "@/components/page-hero";
import { formatPrice, site, withUtm } from "@/lib/site";

export const metadata: Metadata = { title: "Shop" };

const kindLabel: Record<string, string> = { book: "Book", apparel: "Apparel", music: "Music", adult_toy: "Adult Toy", other: "Merch" };

export default async function ShopPage({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const { c } = await searchParams;
  const active = productCategories.find((x) => x.key === c)?.key ?? "all";
  const products = await getProducts(active === "all" ? undefined : (active as ProductCategory));
  const ig = withUtm(`https://www.instagram.com/${site.instagram}`, "site", "referral", "shop");

  return (
    <>
      <PageHero eyebrow="Official store" title="Shop">
        T-shirts, books, music and adult toys from Follow Hotshot. Books come as an instant eBook or a printed paperback or hardcover shipped
        to your door. Also tagged on Instagram{" "}
        <a href={ig} target="_blank" rel="noopener noreferrer" className="text-paper underline">@{site.instagram}</a>.
      </PageHero>
      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6">
        <nav aria-label="Store categories" className="flex flex-wrap gap-2">
          {productCategories.map((x) => (
            <Link
              key={x.key}
              href={x.key === "all" ? "/shop" : `/shop?c=${x.key}`}
              aria-current={active === x.key ? "page" : undefined}
              className={`rounded-full px-4 py-2 text-sm font-semibold ${active === x.key ? "bg-paper text-ink" : "border border-line text-mute hover:text-paper"}`}
            >
              {x.label}
            </Link>
          ))}
        </nav>

        {products.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-line p-10 text-center text-mute">
            Products are being added. Follow{" "}
            <a href={ig} target="_blank" rel="noopener noreferrer" className="text-paper underline">@{site.instagram}</a> to see new drops first.
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => {
              const price = formatPrice(fromPrice(p));
              const formats = p.product_variants.map((v) => v.label);
              return (
                <Link key={p.id} href={p.slug ? `/shop/${p.slug}` : "/shop"} className="group overflow-hidden rounded-2xl border border-line bg-ink-2 hover:border-paper/40">
                  <div className="poster aspect-square overflow-hidden">
                    {p.image_url && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={p.image_url} alt={p.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                    )}
                  </div>
                  <div className="p-5">
                    <p className="text-xs font-semibold uppercase tracking-widest text-hot">{kindLabel[p.category]}</p>
                    <div className="mt-1 flex items-baseline justify-between gap-3">
                      <h2 className="font-semibold">{p.name}</h2>
                      {price && <span className="whitespace-nowrap text-gold">{p.product_variants.length > 1 ? `from ${price}` : price}</span>}
                    </div>
                    {formats.length > 0 && <p className="mt-2 text-sm text-mute">{formats.join(" · ")}</p>}
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}
