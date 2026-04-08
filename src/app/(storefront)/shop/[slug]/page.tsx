import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductStatus } from "@prisma/client";
import { AddToCartButton } from "@/components/storefront/add-to-cart-button";
import { ProductGallery } from "@/components/storefront/product-gallery";
import { ProductGrid } from "@/components/storefront/product-grid";
import { ProductStatusBadge } from "@/components/storefront/product-status-badge";
import { Button } from "@/components/ui/button";
import { formatKes } from "@/lib/utils/currency";
import { getProductBySlug, getRelatedProducts } from "@/server/queries/storefront.queries";
import { getCurrentCartProductIds } from "@/server/services/cart.service";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  return {
    title: product?.name ?? "Bag",
    description: product?.shortDescription,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [product, cartProductIds] = await Promise.all([getProductBySlug(slug), getCurrentCartProductIds()]);

  if (!product) {
    notFound();
  }

  const related = await getRelatedProducts(product.id);

  return (
    <div className="mx-auto w-full max-w-6xl space-y-14 px-4 py-10 md:px-6">
      <section className="grid gap-10 md:grid-cols-2">
        <ProductGallery images={product.images} fallbackAlt={product.name} />

        <div className="space-y-5">
          <ProductStatusBadge status={product.status} />
          <h1 className="font-serif text-4xl text-[var(--text-primary)]">{product.name}</h1>
          <p className="text-2xl font-semibold text-[var(--white-soft)]">{formatKes(product.price)}</p>
          <p className="text-[var(--text-secondary)]">{product.shortDescription}</p>
          <p className="text-sm text-[var(--text-muted)]">Condition: {product.conditionNote}</p>
          <p className="text-sm text-[var(--text-muted)]">Unique thrift piece. Once sold, this listing is retired.</p>

          {product.status === ProductStatus.AVAILABLE ? (
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <AddToCartButton
                productId={product.id}
                isInitiallyInCart={cartProductIds.includes(product.id)}
                className="w-full sm:w-auto"
              />
              <Button variant="secondary" asChild className="w-full sm:w-auto">
                <Link href={`/reserve/${product.slug}`}>Reserve with 50% deposit</Link>
              </Button>
            </div>
          ) : (
            <p className="text-sm text-[var(--text-muted)]">This item is currently unavailable for checkout.</p>
          )}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="font-serif text-3xl text-[var(--text-primary)]">Recent picks</h2>
        <ProductGrid products={related} cartProductIds={cartProductIds} />
      </section>
    </div>
  );
}
