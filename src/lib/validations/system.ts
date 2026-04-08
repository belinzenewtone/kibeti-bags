import { z } from "zod";

export const cronAuthSchema = z.object({
  authorization: z.string().min(10),
});

export const imageUploadSchema = z.object({
  productId: z.string().cuid(),
  altText: z.string().trim().min(2).max(120),
  sortOrder: z.coerce.number().int().min(0).max(1000).default(0),
});
