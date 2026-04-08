import Image from "next/image";
import { notFound } from "next/navigation";
import { AdminShell } from "@/components/layout/admin-shell";
import { ProductForm } from "@/components/admin/product-form";
import { ProductImageUpload } from "@/components/admin/product-image-upload";
import { PageHeader } from "@/components/ui/page-header";
import { requireAdminSession } from "@/lib/auth/session";
import { getProductById } from "@/server/queries/products.queries";

export default async function AdminEditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [session, product] = await Promise.all([requireAdminSession(), getProductById(id)]);

  if (!product) {
    notFound();
  }

  return (
    <AdminShell adminName={session.adminUser.fullName}>
      <section className="space-y-6">
        <PageHeader title="Edit product" description={product.name} />
        <div className="grid gap-6 lg:grid-cols-2">
          <ProductForm
            mode="edit"
            product={{
              id: product.id,
              name: product.name,
              slug: product.slug,
              shortDescription: product.shortDescription,
              conditionNote: product.conditionNote,
              price: product.price,
              status: product.status,
              featured: product.featured,
              imageUrl: product.images[0]?.url,
              imageAltText: product.images[0]?.altText,
            }}
          />
          <div className="space-y-6">
            <ProductImageUpload productId={product.id} />
            <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6">
              <h2 className="mb-4 font-medium text-[var(--text-primary)]">Current images</h2>
              <div className="grid grid-cols-2 gap-3">
                {product.images.map((image) => (
                  <div key={image.id} className="space-y-2 text-xs text-[var(--text-muted)]">
                    <Image
                      src={image.url}
                      alt={image.altText}
                      width={300}
                      height={360}
                      className="h-36 w-full rounded-md object-cover"
                    />
                    <p>{image.altText}</p>
                    <p>Sort: {image.sortOrder}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </AdminShell>
  );
}
