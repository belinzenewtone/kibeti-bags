"use client";

import Image from "next/image";
import Link from "next/link";
import { ProductStatus } from "@prisma/client";
import { ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { formatKes } from "@/lib/utils/currency";

type CartDrawerItem = {
  productId: string;
  id: string;
  product: {
    slug: string;
    name: string;
    price: number;
    status: ProductStatus;
    images: Array<{
      url: string;
      altText: string;
    }>;
  };
};

type CartDrawerProps = {
  isOpen: boolean;
  isLoading: boolean;
  pendingRemoveProductId: string | null;
  items: CartDrawerItem[];
  onOpenChange: (open: boolean) => void;
  onRemoveItem: (productId: string) => Promise<void>;
};

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=900&auto=format&fit=crop";

export function CartDrawer({
  isOpen,
  isLoading,
  pendingRemoveProductId,
  items,
  onOpenChange,
  onRemoveItem,
}: CartDrawerProps) {
  const availableItems = items.filter((item) => item.product.status === ProductStatus.AVAILABLE);
  const subtotal = availableItems.reduce((total, item) => total + item.product.price, 0);

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="!left-auto !right-0 !top-0 !h-dvh !w-full !max-w-md !translate-x-0 !translate-y-0 !rounded-none !border-b-0 !border-r-0 !border-t-0 !bg-[var(--background-secondary)] !p-0">
        <div className="flex h-full flex-col">
          <DialogHeader className="border-b border-[var(--border)] px-5 py-4 text-left">
            <DialogTitle className="font-serif text-2xl text-[var(--text-primary)]">Your cart</DialogTitle>
            <DialogDescription>
              {items.length} item{items.length === 1 ? "" : "s"} selected.
            </DialogDescription>
          </DialogHeader>

          <div className="flex-1 overflow-y-auto px-5 py-4">
            {isLoading ? (
              <p className="text-sm text-[var(--text-muted)]">Refreshing cart...</p>
            ) : items.length === 0 ? (
              <div className="rounded-md border border-dashed border-[var(--border)] bg-[var(--surface)] p-5 text-center">
                <ShoppingBag className="mx-auto h-5 w-5 text-[var(--text-muted)]" />
                <p className="mt-2 text-sm text-[var(--text-secondary)]">Your cart is currently empty.</p>
                <Button asChild variant="secondary" className="mt-4">
                  <Link href="/shop" onClick={() => onOpenChange(false)}>
                    Continue shopping
                  </Link>
                </Button>
              </div>
            ) : (
              <div className="space-y-3">
                {items.map((item) => (
                  <article key={item.id} className="rounded-md border border-[var(--border)] bg-[var(--surface)] p-3">
                    <div className="flex gap-3">
                      <Link href={`/shop/${item.product.slug}`} onClick={() => onOpenChange(false)}>
                        <Image
                          src={item.product.images[0]?.url ?? FALLBACK_IMAGE}
                          alt={item.product.images[0]?.altText ?? item.product.name}
                          width={160}
                          height={200}
                          className="h-20 w-16 rounded-sm object-cover"
                        />
                      </Link>
                      <div className="min-w-0 flex-1">
                        <Link
                          href={`/shop/${item.product.slug}`}
                          onClick={() => onOpenChange(false)}
                          className="line-clamp-1 text-sm font-medium text-[var(--text-primary)]"
                        >
                          {item.product.name}
                        </Link>
                        <p className="mt-1 text-sm text-[var(--white-soft)]">{formatKes(item.product.price)}</p>
                        <div className="mt-2 flex items-center justify-between">
                          {item.product.status === ProductStatus.AVAILABLE ? (
                            <span className="text-xs text-[var(--text-muted)]">Available</span>
                          ) : (
                            <span className="text-xs text-[var(--warning)]">Now unavailable</span>
                          )}
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="h-8 px-2"
                            onClick={() => onRemoveItem(item.productId)}
                            disabled={pendingRemoveProductId === item.productId}
                          >
                            {pendingRemoveProductId === item.productId ? "Removing..." : "Remove"}
                          </Button>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>

          <div className="border-t border-[var(--border)] bg-[var(--surface)] px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
            <div className="mb-4 flex items-center justify-between text-sm text-[var(--text-secondary)]">
              <span>Subtotal</span>
              <span className="font-semibold text-[var(--text-primary)]">{formatKes(subtotal)}</span>
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <Button asChild variant="secondary">
                <Link href="/cart" onClick={() => onOpenChange(false)}>
                  Manage cart
                </Link>
              </Button>
              {availableItems.length === 0 ? (
                <Button type="button" disabled>
                  Checkout
                </Button>
              ) : (
                <Button asChild>
                  <Link href="/checkout" onClick={() => onOpenChange(false)}>
                    Checkout
                  </Link>
                </Button>
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
