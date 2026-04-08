import { Badge } from "@/components/ui/badge";
import { formatKes } from "@/lib/utils/currency";

type ReservationDetailsCardProps = {
  reservation: {
    id: string;
    status: string;
    refundStatus: string;
    customerName: string;
    phoneNumber: string;
    depositAmount: number;
    balanceAmount: number;
    totalAmount: number;
    reservedUntil: Date;
    adminNote: string | null;
  };
};

export function ReservationDetailsCard({ reservation }: ReservationDetailsCardProps) {
  return (
    <section className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6">
      <div className="flex flex-wrap items-center gap-2">
        <Badge>{reservation.status}</Badge>
        <Badge variant="warning">Refund {reservation.refundStatus}</Badge>
      </div>
      <dl className="mt-4 grid gap-2 text-sm text-[var(--text-secondary)]">
        <div>Customer: {reservation.customerName}</div>
        <div>Phone: {reservation.phoneNumber}</div>
        <div>Deposit: {formatKes(reservation.depositAmount)}</div>
        <div>Balance: {formatKes(reservation.balanceAmount)}</div>
        <div>Total: {formatKes(reservation.totalAmount)}</div>
        <div>Expires: {reservation.reservedUntil.toLocaleString()}</div>
        <div>Admin note: {reservation.adminNote ?? "No note"}</div>
      </dl>
    </section>
  );
}
