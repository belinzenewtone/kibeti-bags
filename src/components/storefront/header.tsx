"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ProductStatus } from "@prisma/client";
import { ShoppingBag } from "lucide-react";
import { CartDrawer } from "@/components/storefront/cart-drawer";
import { subscribeToCartUpdates, emitCartUpdated } from "@/lib/cart/events";
import { emitBanner } from "@/lib/feedback/banner-events";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/reserve-info", label: "Reserve" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

type CartItem = {
  id: string;
  productId: string;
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

function isActivePath(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function StorefrontHeader() {
  const pathname = usePathname();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoadingCart, setIsLoadingCart] = useState(false);
  const [pendingRemoveProductId, setPendingRemoveProductId] = useState<string | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const fetchCart = useCallback(async () => {
    setIsLoadingCart(true);
    try {
      const response = await fetch("/api/cart", { cache: "no-store" });
      if (!response.ok) {
        return;
      }
      const payload = (await response.json()) as { cart?: { items?: CartItem[] } };
      setCartItems(payload.cart?.items ?? []);
    } finally {
      setIsLoadingCart(false);
    }
  }, []);

  useEffect(() => {
    void fetchCart();
  }, [fetchCart]);

  useEffect(() => {
    const unsubscribe = subscribeToCartUpdates((detail) => {
      void fetchCart();
      if (detail.open) {
        setIsCartOpen(true);
      }
    });

    return unsubscribe;
  }, [fetchCart]);

  useEffect(() => {
    void fetchCart();
  }, [pathname, fetchCart]);

  const cartCount = cartItems.length;

  const removeItem = useCallback(
    async (productId: string) => {
      setPendingRemoveProductId(productId);
      try {
        await fetch(`/api/cart?productId=${productId}`, {
          method: "DELETE",
        });
        emitCartUpdated({ action: "removed", productId });
        emitBanner({ tone: "info", message: "Item removed from cart." });
      } finally {
        setPendingRemoveProductId(null);
      }
    },
    [],
  );

  const desktopNavLinks = useMemo(
    () =>
      links.map((link) => {
        const isActive = isActivePath(pathname, link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "relative pb-1 transition",
              isActive ? "text-[var(--text-primary)]" : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
            )}
          >
            {link.label}
            <span
              className={cn(
                "absolute -bottom-1 left-0 h-[2px] bg-[var(--accent)] transition-all",
                isActive ? "w-full opacity-100" : "w-0 opacity-0",
              )}
              aria-hidden="true"
            />
          </Link>
        );
      }),
    [pathname],
  );

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--background)]/95 backdrop-blur-sm">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 md:px-6">
          <Link href="/" className="font-serif text-2xl text-[var(--text-primary)]">
            Kibeti Bags
          </Link>
          <nav className="hidden items-center gap-6 text-sm md:flex">{desktopNavLinks}</nav>
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-md border border-[var(--border)] text-[var(--text-secondary)] transition hover:bg-[var(--surface-soft)] hover:text-[var(--text-primary)]"
            aria-label="Open cart"
          >
            <ShoppingBag className="h-4 w-4" />
            {cartCount > 0 ? (
              <span className="absolute -right-1 -top-1 inline-flex min-h-5 min-w-5 items-center justify-center rounded-full bg-[var(--accent)] px-1 text-[10px] font-semibold text-[var(--white-soft)]">
                {cartCount}
              </span>
            ) : null}
          </button>
        </div>
        <nav className="overflow-x-auto border-t border-[var(--border)] px-4 py-3 md:hidden">
          <div className="mx-auto flex w-full max-w-6xl items-center gap-5 text-sm">
            {links.map((link) => {
              const isActive = isActivePath(pathname, link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative whitespace-nowrap pb-1 transition",
                    isActive ? "text-[var(--text-primary)]" : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
                  )}
                >
                  {link.label}
                  <span
                    className={cn(
                      "absolute -bottom-1 left-0 h-[2px] bg-[var(--accent)] transition-all",
                      isActive ? "w-full opacity-100" : "w-0 opacity-0",
                    )}
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </div>
        </nav>
      </header>
      <CartDrawer
        isOpen={isCartOpen}
        isLoading={isLoadingCart}
        pendingRemoveProductId={pendingRemoveProductId}
        items={cartItems}
        onOpenChange={setIsCartOpen}
        onRemoveItem={removeItem}
      />
    </>
  );
}
