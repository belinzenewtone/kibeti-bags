import { ProductStatus } from "@prisma/client";
import { ProductCard } from "@/components/storefront/product-card";

type ProductGridProps = {
  products: Array<{
    id: string;
    slug: string;
    name: string;
    shortDescription: string;
    price: number;
    status: ProductStatus;
    images: Array<{ url: string; altText: string }>;
  }>;
  cartProductIds?: string[];
};

export function ProductGrid({ products, cartProductIds = [] }: ProductGridProps) {
  const cartSet = new Set(cartProductIds);

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} isInCart={cartSet.has(product.id)} />
      ))}
    </div>
  );
}
