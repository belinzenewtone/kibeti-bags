"use client";

export const CART_UPDATED_EVENT = "kibeti:cart-updated";

export type CartUpdatedDetail = {
  open?: boolean;
  action?: "added" | "removed" | "refreshed";
  productId?: string;
  cartProductIds?: string[];
};

export function emitCartUpdated(detail: CartUpdatedDetail = {}) {
  window.dispatchEvent(new CustomEvent<CartUpdatedDetail>(CART_UPDATED_EVENT, { detail }));
}

export function subscribeToCartUpdates(listener: (detail: CartUpdatedDetail) => void) {
  const handler = (event: Event) => {
    const customEvent = event as CustomEvent<CartUpdatedDetail>;
    listener(customEvent.detail ?? {});
  };

  window.addEventListener(CART_UPDATED_EVENT, handler);

  return () => {
    window.removeEventListener(CART_UPDATED_EVENT, handler);
  };
}
