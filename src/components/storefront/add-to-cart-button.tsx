"use client";

import { useEffect, useState } from "react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { emitCartUpdated, subscribeToCartUpdates } from "@/lib/cart/events";
import { emitBanner } from "@/lib/feedback/banner-events";
import { cn } from "@/lib/utils";

type AddToCartButtonProps = {
  productId: string;
  label?: string;
  addedLabel?: string;
  className?: string;
  size?: ButtonProps["size"];
  isInitiallyInCart?: boolean;
};

export function AddToCartButton({
  productId,
  label = "Add to cart",
  addedLabel = "Added to cart",
  className,
  size = "default",
  isInitiallyInCart = false,
}: AddToCartButtonProps) {
  const [isInCart, setIsInCart] = useState(isInitiallyInCart);
  const [isPending, setIsPending] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    setIsInCart(isInitiallyInCart);
  }, [isInitiallyInCart]);

  useEffect(() => {
    return subscribeToCartUpdates((detail) => {
      if (detail.action === "added" && detail.productId === productId) {
        setIsInCart(true);
        return;
      }

      if (detail.action === "removed" && detail.productId === productId) {
        setIsInCart(false);
        return;
      }

      if (detail.cartProductIds) {
        setIsInCart(detail.cartProductIds.includes(productId));
      }
    });
  }, [productId]);

  const addToCart = async () => {
    if (isInCart) {
      return;
    }

    setIsPending(true);
    setErrorMessage(null);

    try {
      const response = await fetch("/api/cart", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ productId }),
      });

      if (!response.ok) {
        const payload = (await response.json().catch(() => ({}))) as { error?: string };
        throw new Error(payload.error ?? "Unable to add this item right now.");
      }

      setIsInCart(true);
      emitCartUpdated({ open: true, action: "added", productId });
      emitBanner({ tone: "success", message: "Item added to cart." });
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Unable to add this item right now.");
    } finally {
      setIsPending(false);
    }
  };

  return (
    <div className={cn("space-y-1", className)}>
      <Button
        type="button"
        size={size}
        variant={isInCart ? "secondary" : "primary"}
        onClick={addToCart}
        disabled={isPending || isInCart}
        className="w-full"
      >
        {isPending ? "Adding..." : isInCart ? addedLabel : label}
      </Button>
      {errorMessage ? <p className="text-xs text-[var(--danger)]">{errorMessage}</p> : null}
    </div>
  );
}
