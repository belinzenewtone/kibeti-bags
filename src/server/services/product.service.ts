import { ProductStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma/client";
import type { ProductCreateInput, ProductUpdateInput } from "@/lib/validations/product";
import { assertProductTransition } from "@/lib/domain/state-machine";
import { appendAuditLog } from "@/server/services/audit.service";
import { createAdminNotification } from "@/lib/notifications/service";

export async function createProduct(input: ProductCreateInput, adminUserId?: string) {
  const product = await prisma.product.create({
    data: {
      name: input.name,
      slug: input.slug,
      shortDescription: input.shortDescription,
      conditionNote: input.conditionNote,
      price: input.price,
      status: input.status,
      featured: input.featured,
      images: {
        createMany: {
          data: input.images,
        },
      },
    },
    include: { images: true },
  });

  await appendAuditLog({
    adminUserId,
    action: "product.created",
    entityType: "Product",
    entityId: product.id,
    metadata: { status: product.status, featured: product.featured },
  });

  return product;
}

export async function updateProduct(input: ProductUpdateInput, adminUserId?: string) {
  const product = await prisma.product.update({
    where: { id: input.id },
    data: {
      name: input.name,
      slug: input.slug,
      shortDescription: input.shortDescription,
      conditionNote: input.conditionNote,
      price: input.price,
      status: input.status,
      featured: input.featured,
      ...(input.images
        ? {
            images: {
              deleteMany: {},
              createMany: { data: input.images },
            },
          }
        : {}),
    },
    include: { images: true },
  });

  await appendAuditLog({
    adminUserId,
    action: "product.updated",
    entityType: "Product",
    entityId: product.id,
    metadata: { status: product.status, featured: product.featured },
  });

  return product;
}

export async function updateProductStatus(
  productId: string,
  nextStatus: ProductStatus,
  adminUserId?: string,
  reason?: string,
) {
  const product = await prisma.product.findUnique({ where: { id: productId } });

  if (!product) {
    throw new Error("Product not found");
  }

  assertProductTransition(product.status, nextStatus);

  const updated = await prisma.product.update({
    where: { id: product.id },
    data: { status: nextStatus, archivedAt: nextStatus === "ARCHIVED" ? new Date() : null },
  });

  await Promise.all([
    appendAuditLog({
      adminUserId,
      action: "product.status.updated",
      entityType: "Product",
      entityId: product.id,
      metadata: { from: product.status, to: nextStatus, reason },
    }),
    createAdminNotification({
      type: "PRODUCT_STATUS_UPDATED",
      message: `${product.name} changed from ${product.status} to ${nextStatus}`,
      relatedEntityType: "Product",
      relatedEntityId: product.id,
    }),
  ]);

  return updated;
}

export async function archiveProduct(productId: string, adminUserId?: string) {
  return updateProductStatus(productId, "ARCHIVED", adminUserId, "Manually archived");
}

export async function deleteProduct(productId: string, adminUserId?: string) {
  const deleted = await prisma.product.delete({ where: { id: productId } });

  await appendAuditLog({
    adminUserId,
    action: "product.deleted",
    entityType: "Product",
    entityId: productId,
    metadata: { slug: deleted.slug },
  });

  return deleted;
}
