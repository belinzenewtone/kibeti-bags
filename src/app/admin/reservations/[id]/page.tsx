import { notFound } from "next/navigation";
import { AdminShell } from "@/components/layout/admin-shell";
import { ReservationDetailsCard } from "@/components/admin/reservation-details-card";
import { PageHeader } from "@/components/ui/page-header";
import { GenerateBalanceLinkButton } from "@/components/admin/generate-balance-link-button";
import { requireAdminSession } from "@/lib/auth/session";
import { getReservationById } from "@/server/queries/reservations.queries";

export default async function AdminReservationDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [session, reservation] = await Promise.all([requireAdminSession(), getReservationById(id)]);

  if (!reservation) {
    notFound();
  }

  return (
    <AdminShell adminName={session.adminUser.fullName}>
      <section className="space-y-6">
        <PageHeader
          title="Reservation Details"
          description={reservation.order.orderNumber}
          action={<GenerateBalanceLinkButton reservationId={reservation.id} />}
        />
        <ReservationDetailsCard reservation={reservation} />
      </section>
    </AdminShell>
  );
}
