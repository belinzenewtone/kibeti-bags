import Link from "next/link";
import { Button } from "@/components/ui/button";
import { formatKes } from "@/lib/utils/currency";

type CartSummaryProps = {
  subtotal: number;
  itemCount: number;
};

export function CartSummary({ subtotal, itemCount }: CartSummaryProps) {
  return (
    <aside className="space-y-5 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6">
      <h2 className="font-serif text-2xl text-[var(--text-primary)]">Cart summary</h2>
      <div className="space-y-3 text-sm text-[var(--text-secondary)]">
        <div className="flex items-center justify-between">
          <span>Items</span>
          <span>{itemCount}</span>
        </div>
        <div className="flex items-center justify-between">
          <span>Subtotal</span>
          <span className="font-semibold text-[var(--text-primary)]">{formatKes(subtotal)}</span>
        </div>
      </div>
      <p className="text-xs text-[var(--text-muted)]">Delivery fee is calculated at checkout based on your location.</p>
      <Button asChild className="w-full">
        <Link href="/checkout">Continue to checkout</Link>
      </Button>
    </aside>
  );
}
