import { ProductStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma/client";

export async function getFeaturedProducts() {
  return prisma.product.findMany({
    where: {
      featured: true,
      status: ProductStatus.AVAILABLE,
    },
    include: {
      images: {
        orderBy: { sortOrder: "asc" },
        take: 1,
      },
    },
    orderBy: { createdAt: "desc" },
    take: 8,
  });
}

export async function getLatestProducts(limit = 8) {
  return prisma.product.findMany({
    where: {
      status: ProductStatus.AVAILABLE,
    },
    include: {
      images: {
        orderBy: { sortOrder: "asc" },
        take: 1,
      },
    },
    orderBy: { createdAt: "desc" },
    take: limit,
  });
}

export async function listStorefrontProducts(params: {
  search?: string;
  status?: ProductStatus;
}) {
  return prisma.product.findMany({
    where: {
      status: params.status ?? ProductStatus.AVAILABLE,
      ...(params.search
        ? {
            OR: [
              { name: { contains: params.search, mode: "insensitive" } },
              { shortDescription: { contains: params.search, mode: "insensitive" } },
            ],
          }
        : {}),
    },
    include: {
      images: {
        orderBy: { sortOrder: "asc" },
        take: 1,
      },
    },
    orderBy: { createdAt: "desc" },
  });
}

export async function getProductBySlug(slug: string) {
  return prisma.product.findUnique({
    where: { slug },
    include: {
      images: {
        orderBy: { sortOrder: "asc" },
      },
    },
  });
}

export async function getRelatedProducts(productId: string, limit = 4) {
  return prisma.product.findMany({
    where: {
      id: { not: productId },
      status: ProductStatus.AVAILABLE,
    },
    include: {
      images: {
        orderBy: { sortOrder: "asc" },
        take: 1,
      },
    },
    orderBy: { createdAt: "desc" },
    take: limit,
  });
}

export async function getDeliveryZones() {
  return prisma.deliveryZone.findMany({
    where: { isActive: true },
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
  });
}
