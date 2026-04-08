import Link from "next/link";
import Image from "next/image";
import { AdminShell } from "@/components/layout/admin-shell";
import { PageHeader } from "@/components/ui/page-header";
import { ProductStatusBadge } from "@/components/storefront/product-status-badge";
import { Button } from "@/components/ui/button";
import { requireAdminSession } from "@/lib/auth/session";
import { formatKes } from "@/lib/utils/currency";
import { listProductsForAdmin } from "@/server/queries/products.queries";

export default async function AdminProductsPage() {
  const [session, products] = await Promise.all([requireAdminSession(), listProductsForAdmin()]);

  return (
    <AdminShell adminName={session.adminUser.fullName}>
      <section className="space-y-6">
        <PageHeader
          title="Products"
          description="Manage listings, statuses, and feature flags."
          action={
            <Button asChild>
              <Link href="/admin/products/new">Add product</Link>
            </Button>
          }
        />

        <div className="grid gap-4 lg:grid-cols-2">
          {products.map((product) => (
            <article key={product.id} className="flex gap-4 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4">
              <Image
                src={product.images[0]?.url ?? "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=1200&auto=format&fit=crop"}
                alt={product.images[0]?.altText ?? product.name}
                width={360}
                height={420}
                className="h-28 w-24 rounded-md object-cover"
              />
              <div className="flex-1 space-y-2">
                <div className="flex items-start justify-between gap-3">
                  <h2 className="font-medium text-[var(--text-primary)]">{product.name}</h2>
                  <ProductStatusBadge status={product.status} />
                </div>
                <p className="text-sm text-[var(--text-muted)]">{product.shortDescription}</p>
                <p className="text-sm text-[var(--text-secondary)]">{formatKes(product.price)}</p>
                <div className="flex gap-3 text-sm">
                  <Link href={`/admin/products/${product.id}/edit`} className="text-[var(--accent)] hover:underline">
                    Edit
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </AdminShell>
  );
}
