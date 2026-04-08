import type { Metadata } from "next";
import { ProductGrid } from "@/components/storefront/product-grid";
import { PageHeader } from "@/components/ui/page-header";
import { SearchInput } from "@/components/ui/search-input";
import { listStorefrontProducts } from "@/server/queries/storefront.queries";
import { getCurrentCartProductIds } from "@/server/services/cart.service";

export const metadata: Metadata = {
  title: "Shop",
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string }>;
}) {
  const params = await searchParams;
  const [products, cartProductIds] = await Promise.all([
    listStorefrontProducts({ search: params.search }),
    getCurrentCartProductIds(),
  ]);

  return (
    <section className="mx-auto w-full max-w-6xl space-y-8 px-4 py-10 md:px-6">
      <PageHeader title="Shop" description="Browse available thrift handbags." />
      <form action="/shop" className="max-w-md">
        <SearchInput defaultValue={params.search} placeholder="Search bags" />
      </form>
      <ProductGrid products={products} cartProductIds={cartProductIds} />
    </section>
  );
}
