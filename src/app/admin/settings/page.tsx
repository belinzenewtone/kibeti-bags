import { AdminShell } from "@/components/layout/admin-shell";
import { DeliveryZonesManager } from "@/components/admin/delivery-zones-manager";
import { PageHeader } from "@/components/ui/page-header";
import { requireAdminSession } from "@/lib/auth/session";
import { prisma } from "@/lib/prisma/client";

export default async function AdminSettingsPage() {
  const session = await requireAdminSession();
  const zones = await prisma.deliveryZone.findMany({ orderBy: [{ sortOrder: "asc" }, { name: "asc" }] });

  return (
    <AdminShell adminName={session.adminUser.fullName}>
      <section className="space-y-6">
        <PageHeader title="Settings" description="Delivery zones and operational settings." />
        <DeliveryZonesManager zones={zones} />
      </section>
    </AdminShell>
  );
}
