import { AdminShell } from "@/components/layout/admin-shell";
import { PageHeader } from "@/components/ui/page-header";
import { requireAdminSession } from "@/lib/auth/session";
import { getInventoryBreakdown } from "@/server/queries/dashboard.queries";
import { InventoryChart } from "@/components/charts/inventory-chart";

export default async function AdminInventoryPage() {
  const [session, inventory] = await Promise.all([requireAdminSession(), getInventoryBreakdown()]);

  return (
    <AdminShell adminName={session.adminUser.fullName}>
      <section className="space-y-6">
        <PageHeader title="Inventory" description="Current inventory state breakdown." />
        <InventoryChart data={inventory} />
      </section>
    </AdminShell>
  );
}
