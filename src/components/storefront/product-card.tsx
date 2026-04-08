import Link from "next/link";
import Image from "next/image";
import { ProductStatus } from "@prisma/client";
import { AddToCartButton } from "@/components/storefront/add-to-cart-button";
import { Button } from "@/components/ui/button";
import { ProductStatusBadge } from "@/components/storefront/product-status-badge";
import { formatKes } from "@/lib/utils/currency";

type ProductCardProps = {
  product: {
    id: string;
    slug: string;
    name: string;
    shortDescription: string;
    price: number;
    status: ProductStatus;
    images: Array<{ url: string; altText: string }>;
  };
  isInCart?: boolean;
};

export function ProductCard({ product, isInCart = false }: ProductCardProps) {
  const image = product.images[0];

  return (
    <article className="group overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)]">
      <Link href={`/shop/${product.slug}`}>
        <div className="overflow-hidden bg-[var(--surface-soft)]">
          <Image
            src={image?.url ?? "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop"}
            alt={image?.altText ?? product.name}
            width={1200}
            height={1500}
            className="aspect-[4/5] w-full object-cover transition duration-300 group-hover:scale-[1.02]"
          />
        </div>
      </Link>
      <div className="space-y-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-serif text-xl text-[var(--text-primary)]">{product.name}</h3>
          <ProductStatusBadge status={product.status} />
        </div>
        <p className="line-clamp-2 text-sm text-[var(--text-muted)]">{product.shortDescription}</p>
        <p className="text-sm font-semibold text-[var(--white-soft)]">{formatKes(product.price)}</p>
        <div className="flex flex-col gap-2 sm:flex-row">
          <Button asChild variant="secondary" className="w-full">
            <Link href={`/shop/${product.slug}`}>View details</Link>
          </Button>
          {product.status === ProductStatus.AVAILABLE ? (
            <AddToCartButton productId={product.id} className="w-full" isInitiallyInCart={isInCart} />
          ) : null}
        </div>
      </div>
    </article>
  );
}
