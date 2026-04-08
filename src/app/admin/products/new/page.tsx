import { AdminShell } from "@/components/layout/admin-shell";
import { ProductForm } from "@/components/admin/product-form";
import { PageHeader } from "@/components/ui/page-header";
import { requireAdminSession } from "@/lib/auth/session";

export default async function AdminNewProductPage() {
  const session = await requireAdminSession();

  return (
    <AdminShell adminName={session.adminUser.fullName}>
      <section className="space-y-6">
        <PageHeader title="Create product" description="Add a new one-off handbag listing." />
        <ProductForm mode="create" />
      </section>
    </AdminShell>
  );
}
