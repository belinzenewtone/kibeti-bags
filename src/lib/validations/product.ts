import { ProductStatus } from "@prisma/client";
import { z } from "zod";

export const productImageInputSchema = z.object({
  url: z.string().url(),
  altText: z.string().trim().min(2).max(120),
  sortOrder: z.number().int().min(0).max(1000),
});

export const productCreateSchema = z.object({
  name: z.string().trim().min(3).max(120),
  slug: z.string().trim().toLowerCase().regex(/^[a-z0-9-]+$/),
  shortDescription: z.string().trim().min(10).max(280),
  conditionNote: z.string().trim().min(3).max(140),
  price: z.number().int().min(100),
  status: z.nativeEnum(ProductStatus).default(ProductStatus.AVAILABLE),
  featured: z.boolean().default(false),
  images: z.array(productImageInputSchema).min(1),
});

export const productUpdateSchema = productCreateSchema.partial().extend({
  id: z.string().cuid(),
});

export const productStatusUpdateSchema = z.object({
  productId: z.string().cuid(),
  status: z.nativeEnum(ProductStatus),
  reason: z.string().trim().max(200).optional(),
});

export const productListQuerySchema = z.object({
  search: z.string().optional(),
  status: z.nativeEnum(ProductStatus).optional(),
  featured: z.enum(["true", "false"]).optional(),
  page: z.coerce.number().int().min(1).default(1),
});

export type ProductCreateInput = z.infer<typeof productCreateSchema>;
export type ProductUpdateInput = z.infer<typeof productUpdateSchema>;
