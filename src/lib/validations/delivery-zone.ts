import { z } from "zod";

export const deliveryZoneCreateSchema = z.object({
  name: z.string().trim().min(2).max(80),
  flatFee: z.number().int().min(0).max(5_000_000),
  sortOrder: z.number().int().min(0).max(10_000).default(0),
  isActive: z.boolean().default(true),
});

export const deliveryZoneUpdateSchema = deliveryZoneCreateSchema.partial().extend({
  id: z.string().cuid(),
});

export type DeliveryZoneCreateInput = z.infer<typeof deliveryZoneCreateSchema>;
export type DeliveryZoneUpdateInput = z.infer<typeof deliveryZoneUpdateSchema>;
