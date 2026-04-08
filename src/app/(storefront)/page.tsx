import type { Metadata } from "next";
import { HeroSection } from "@/components/storefront/hero-section";
import { ProductGrid } from "@/components/storefront/product-grid";
import { ReserveInfoSection } from "@/components/storefront/reserve-info-section";
import { SectionHeading } from "@/components/ui/section-heading";
import { getFeaturedProducts, getLatestProducts } from "@/server/queries/storefront.queries";
import { getCurrentCartProductIds } from "@/server/services/cart.service";

export const metadata: Metadata = {
  title: "Home",
};

export default async function HomePage() {
  const [featuredProducts, latestProducts, cartProductIds] = await Promise.all([
    getFeaturedProducts(),
    getLatestProducts(8),
    getCurrentCartProductIds(),
  ]);

  return (
    <div className="space-y-20 pb-16">
      <HeroSection />

      <section className="mx-auto w-full max-w-6xl px-4 md:px-6">
        <SectionHeading
          eyebrow="Featured"
          title="Curated weekly highlights"
          description="One-off thrift finds selected for condition, shape, and styling range."
        />
        <div className="mt-6">
          <ProductGrid products={featuredProducts} cartProductIds={cartProductIds} />
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 md:px-6">
        <SectionHeading
          eyebrow="New finds"
          title="Fresh arrivals"
          description="Latest pieces added to inventory. Once sold, each listing is retired."
        />
        <div className="mt-6">
          <ProductGrid products={latestProducts} cartProductIds={cartProductIds} />
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 md:px-6">
        <ReserveInfoSection />
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 md:px-6">
        <SectionHeading
          eyebrow="Why shop with us"
          title="Simple, curated, trustworthy"
          description="No clutter. No inflated catalog. Just unique handbags with clear checkout and reservation options."
        />
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {[
            "Curated thrift quality",
            "Unique one-off pieces",
            "Straightforward M-Pesa checkout",
          ].map((item) => (
            <div key={item} className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5 text-[var(--text-secondary)]">
              {item}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
