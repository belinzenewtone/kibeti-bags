import { notFound } from "next/navigation";
import { AdminShell } from "@/components/layout/admin-shell";
import { OrderDetailsCard } from "@/components/admin/order-details-card";
import { PageHeader } from "@/components/ui/page-header";
import { requireAdminSession } from "@/lib/auth/session";
import { getOrderById } from "@/server/queries/orders.queries";

export default async function AdminOrderDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [session, order] = await Promise.all([requireAdminSession(), getOrderById(id)]);

  if (!order) {
    notFound();
  }

  return (
    <AdminShell adminName={session.adminUser.fullName}>
      <section className="space-y-6">
        <PageHeader title="Order Details" description={order.orderNumber} />
        <OrderDetailsCard order={order} />
      </section>
    </AdminShell>
  );
}
