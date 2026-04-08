import type { Metadata } from "next";
import { CheckoutForm } from "@/components/forms/checkout-form";
import { PageHeader } from "@/components/ui/page-header";
import { formatKes } from "@/lib/utils/currency";
import { getDeliveryZones } from "@/server/queries/storefront.queries";
import { calculateCartSubtotal, getCurrentCart, getExistingCartToken } from "@/server/services/cart.service";

export const metadata: Metadata = {
  title: "Checkout",
};

export default async function CheckoutPage() {
  const [cart, cartToken, zones] = await Promise.all([getCurrentCart(), getExistingCartToken(), getDeliveryZones()]);
  const items = cart?.items ?? [];
  const subtotal = calculateCartSubtotal(items);

  return (
    <section className="mx-auto w-full max-w-6xl space-y-8 px-4 py-10 md:px-6">
      <PageHeader title="Guest Checkout" description="M-Pesa only. No account required." />

      {items.length === 0 ? (
        <p className="text-[var(--text-muted)]">Your cart is empty. Add items before checkout.</p>
      ) : (
        <div className="grid gap-8 md:grid-cols-[1fr_320px]">
          <CheckoutForm cartToken={cartToken ?? ""} zones={zones} />
          <aside className="space-y-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6">
            <h2 className="font-serif text-2xl text-[var(--text-primary)]">Order preview</h2>
            {items.map((item) => (
              <div key={item.id} className="flex items-center justify-between text-sm text-[var(--text-secondary)]">
                <span>{item.product.name}</span>
                <span>{formatKes(item.product.price)}</span>
              </div>
            ))}
            <div className="border-t border-[var(--border)] pt-3 text-sm text-[var(--text-secondary)]">
              <div className="flex items-center justify-between">
                <span>Subtotal</span>
                <span>{formatKes(subtotal)}</span>
              </div>
              <p className="mt-2 text-xs text-[var(--text-muted)]">Delivery fee will be added from selected location.</p>
            </div>
          </aside>
        </div>
      )}
    </section>
  );
}
