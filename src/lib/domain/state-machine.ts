import { ProductStatus } from "@prisma/client";

const productTransitions: Record<ProductStatus, ProductStatus[]> = {
  AVAILABLE: ["RESERVED", "SOLD"],
  RESERVED: ["SOLD", "AVAILABLE"],
  SOLD: ["ARCHIVED"],
  ARCHIVED: [],
};

export function canTransitionProductStatus(
  current: ProductStatus,
  next: ProductStatus,
) {
  return productTransitions[current].includes(next);
}

export function assertProductTransition(
  current: ProductStatus,
  next: ProductStatus,
) {
  if (!canTransitionProductStatus(current, next)) {
    throw new Error(`Invalid product transition: ${current} -> ${next}`);
  }
}
