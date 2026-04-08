import type { Metadata } from "next";
import Image from "next/image";
import { CartItemsList } from "@/components/storefront/cart-items-list";
import { CartSummary } from "@/components/storefront/cart-summary";
import { PageHeader } from "@/components/ui/page-header";
import { formatKes } from "@/lib/utils/currency";
import { calculateCartSubtotal, getCurrentCart } from "@/server/services/cart.service";

export const metadata: Metadata = {
  title: "Cart",
};

export default async function CartPage() {
  const cart = await getCurrentCart();
  const items = cart?.items ?? [];
  const subtotal = calculateCartSubtotal(items);

  return (
    <section className="mx-auto w-full max-w-6xl space-y-8 px-4 py-10 md:px-6">
      <PageHeader title="Cart" description="Review your selected handbags." />
      {items.length === 0 ? (
        <p className="text-[var(--text-muted)]">Your cart is empty.</p>
      ) : (
        <div className="grid gap-8 md:grid-cols-[1fr_320px]">
          <div className="space-y-4">
            {items.map((item) => (
              <article key={item.id} className="flex gap-4 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4">
                <Image
                  src={item.product.images[0]?.url ?? "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=900&auto=format&fit=crop"}
                  alt={item.product.images[0]?.altText ?? item.product.name}
                  width={180}
                  height={240}
                  className="h-24 w-20 rounded-md object-cover"
                />
                <div className="space-y-1">
                  <h2 className="font-medium text-[var(--text-primary)]">{item.product.name}</h2>
                  <p className="text-sm text-[var(--text-muted)]">{item.product.shortDescription}</p>
                  <p className="text-sm text-[var(--text-secondary)]">{formatKes(item.product.price)}</p>
                </div>
              </article>
            ))}

            <CartItemsList
              items={items.map((entry) => ({
                productId: entry.productId,
                name: entry.product.name,
              }))}
            />
          </div>

          <CartSummary subtotal={subtotal} itemCount={items.length} />
        </div>
      )}
    </section>
  );
}
