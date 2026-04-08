"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { emitCartUpdated } from "@/lib/cart/events";
import { emitBanner } from "@/lib/feedback/banner-events";

type CartItemsListProps = {
  items: Array<{
    productId: string;
    name: string;
  }>;
};

export function CartItemsList({ items }: CartItemsListProps) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  const removeItem = (productId: string) => {
    startTransition(async () => {
      await fetch(`/api/cart?productId=${productId}`, {
        method: "DELETE",
      });
      emitCartUpdated({ action: "removed", productId });
      emitBanner({ tone: "info", message: "Item removed from cart." });
      router.refresh();
    });
  };

  return (
    <div className="space-y-3">
      {items.map((item) => (
        <Button
          key={item.productId}
          variant="secondary"
          size="sm"
          onClick={() => removeItem(item.productId)}
          disabled={pending}
        >
          Remove {item.name}
        </Button>
      ))}
    </div>
  );
}
