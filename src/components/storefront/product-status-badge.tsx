import { ProductStatus } from "@prisma/client";
import { Badge } from "@/components/ui/badge";

type ProductStatusBadgeProps = {
  status: ProductStatus;
};

export function ProductStatusBadge({ status }: ProductStatusBadgeProps) {
  if (status === ProductStatus.AVAILABLE) {
    return <Badge variant="success">Available</Badge>;
  }

  if (status === ProductStatus.RESERVED) {
    return <Badge variant="warning">Reserved</Badge>;
  }

  if (status === ProductStatus.SOLD) {
    return <Badge variant="danger">Sold</Badge>;
  }

  return <Badge>Archived</Badge>;
}
