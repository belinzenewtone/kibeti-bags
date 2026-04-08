import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductStatus } from "@prisma/client";
import { ReservationForm } from "@/components/forms/reservation-form";
import { PageHeader } from "@/components/ui/page-header";
import { ProductStatusBadge } from "@/components/storefront/product-status-badge";
import { formatKes } from "@/lib/utils/currency";
import { getProductBySlug, getDeliveryZones } from "@/server/queries/storefront.queries";

export const metadata: Metadata = {
  title: "Reserve",
};

export default async function ReservePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [product, zones] = await Promise.all([getProductBySlug(slug), getDeliveryZones()]);

  if (!product) {
    notFound();
  }

  return (
    <section className="mx-auto w-full max-w-4xl space-y-6 px-4 py-10 md:px-6">
      <PageHeader title="Reserve this handbag" description="Pay 50% now and complete the balance within 5 days." />
      <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="font-serif text-2xl text-[var(--text-primary)]">{product.name}</h2>
            <p className="text-sm text-[var(--text-muted)]">{product.shortDescription}</p>
          </div>
          <p className="text-lg font-semibold text-[var(--text-primary)]">{formatKes(product.price)}</p>
        </div>
        <div className="mt-3">
          <ProductStatusBadge status={product.status} />
        </div>
      </div>

      {product.status === ProductStatus.AVAILABLE ? (
        <ReservationForm productSlug={product.slug} zones={zones} />
      ) : (
        <p className="text-[var(--text-muted)]">This item is currently unavailable for reservation.</p>
      )}
    </section>
  );
}
