import { AdminShell } from "@/components/layout/admin-shell";
import { ReservationTable } from "@/components/admin/reservation-table";
import { PageHeader } from "@/components/ui/page-header";
import { requireAdminSession } from "@/lib/auth/session";
import { listReservations } from "@/server/queries/reservations.queries";

export default async function AdminReservationsPage() {
  const [session, reservations] = await Promise.all([requireAdminSession(), listReservations()]);

  return (
    <AdminShell adminName={session.adminUser.fullName}>
      <section className="space-y-6">
        <PageHeader title="Reservations" description="Monitor active, expiring, and completed reservations." />
        <ReservationTable
          rows={reservations.map((reservation) => ({
            id: reservation.id,
            orderNumber: reservation.order.orderNumber,
            customerName: reservation.customerName,
            status: reservation.status,
            reservedUntil: reservation.reservedUntil,
          }))}
        />
      </section>
    </AdminShell>
  );
}
