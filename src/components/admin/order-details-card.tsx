import { Badge } from "@/components/ui/badge";
import { formatKes } from "@/lib/utils/currency";

type OrderDetailsCardProps = {
  order: {
    orderNumber: string;
    paymentStatus: string;
    orderStatus: string;
    customerName: string;
    phoneNumber: string;
    deliveryLocation: string;
    deliveryAddress: string;
    totalAmount: number;
    mpesaReference: string | null;
    internalNote: string | null;
  };
};

export function OrderDetailsCard({ order }: OrderDetailsCardProps) {
  return (
    <section className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6">
      <div className="flex flex-wrap items-center gap-2">
        <Badge>{order.paymentStatus}</Badge>
        <Badge>{order.orderStatus}</Badge>
      </div>
      <dl className="mt-4 grid gap-2 text-sm text-[var(--text-secondary)]">
        <div>Order: {order.orderNumber}</div>
        <div>Customer: {order.customerName}</div>
        <div>Phone: {order.phoneNumber}</div>
        <div>Location: {order.deliveryLocation}</div>
        <div>Address: {order.deliveryAddress}</div>
        <div>Total: {formatKes(order.totalAmount)}</div>
        <div>M-Pesa ref: {order.mpesaReference ?? "Pending"}</div>
        <div>Internal note: {order.internalNote ?? "None"}</div>
      </dl>
    </section>
  );
}
