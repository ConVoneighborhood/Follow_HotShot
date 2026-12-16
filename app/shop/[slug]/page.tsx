import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct } from "@/lib/content";
import { VariantPicker } from "@/components/variant-picker";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = await getProduct((await params).slug);
  return { title: p?.name ?? "Shop" };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const product = await getProduct((await params).slug);
  if (!product) notFound();
  const physical = product.product_variants.some((v) => v.kind === "physical");

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <Link href="/shop" className="text-sm text-mute hover:text-paper">← Shop</Link>
      <div className="mt-6 grid gap-10 md:grid-cols-2">
        <div className="poster aspect-square overflow-hidden rounded-3xl">
          {product.image_url && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={product.image_url} alt={product.name} className="h-full w-full object-cover" />
          )}
        </div>
        <div>
          <h1 className="display text-5xl sm:text-6xl">{product.name}</h1>
          {product.description && <p className="mt-4 whitespace-pre-line text-paper/85">{product.description}</p>}
          <div className="mt-8">
            <VariantPicker variants={product.product_variants} fallbackUrl={product.buy_url} />
          </div>
          {physical && <p className="mt-6 text-sm text-mute">Printed copies are made to order and shipped with tracking. Shipping is calculated at checkout.</p>}
        </div>
      </div>
    </div>
  );
}
