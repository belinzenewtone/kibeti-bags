import { z } from "zod";

const phoneRegex = /^2547\d{8}$/;

export const directCheckoutSchema = z.object({
  customerName: z.string().trim().min(3).max(80),
  phoneNumber: z.string().trim().regex(phoneRegex, "Use format 2547XXXXXXXX"),
  deliveryLocation: z.string().trim().min(2).max(80),
  deliveryAddress: z.string().trim().min(5).max(220),
  note: z.string().trim().max(280).optional().or(z.literal("")),
  cartToken: z.string().min(10),
});

export const reservationCheckoutSchema = z.object({
  productSlug: z.string().min(2),
  customerName: z.string().trim().min(3).max(80),
  phoneNumber: z.string().trim().regex(phoneRegex, "Use format 2547XXXXXXXX"),
  deliveryLocation: z.string().trim().min(2).max(80),
  deliveryAddress: z.string().trim().min(5).max(220),
  note: z.string().trim().max(280).optional().or(z.literal("")),
});

export const payReservationBalanceSchema = z.object({
  token: z.string().min(10),
  phoneNumber: z.string().trim().regex(phoneRegex, "Use format 2547XXXXXXXX"),
});

export type DirectCheckoutInput = z.infer<typeof directCheckoutSchema>;
export type ReservationCheckoutInput = z.infer<typeof reservationCheckoutSchema>;
export type ReservationBalanceInput = z.infer<typeof payReservationBalanceSchema>;
