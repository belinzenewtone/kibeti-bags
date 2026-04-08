import { AdminShell } from "@/components/layout/admin-shell";
import { OrdersTable } from "@/components/admin/orders-table";
import { PageHeader } from "@/components/ui/page-header";
import { requireAdminSession } from "@/lib/auth/session";
import { listOrders } from "@/server/queries/orders.queries";

export default async function AdminOrdersPage() {
  const [session, orders] = await Promise.all([requireAdminSession(), listOrders()]);

  return (
    <AdminShell adminName={session.adminUser.fullName}>
      <section className="space-y-6">
        <PageHeader title="Orders" description="Track direct purchases and reservation orders." />
        <OrdersTable
          rows={orders.map((order) => ({
            id: order.id,
            orderNumber: order.orderNumber,
            customerName: order.customerName,
            paymentStatus: order.paymentStatus,
            totalAmount: order.totalAmount,
          }))}
        />
      </section>
    </AdminShell>
  );
}
