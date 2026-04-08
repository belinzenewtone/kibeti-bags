import { NotificationType, OrderStatus, PaymentStatus, RefundStatus, ReservationStatus } from "@prisma/client";
import { z } from "zod";

export const orderFilterSchema = z.object({
  search: z.string().optional(),
  paymentStatus: z.nativeEnum(PaymentStatus).optional(),
  orderStatus: z.nativeEnum(OrderStatus).optional(),
  page: z.coerce.number().int().min(1).default(1),
});

export const reservationFilterSchema = z.object({
  search: z.string().optional(),
  status: z.nativeEnum(ReservationStatus).optional(),
  refundStatus: z.nativeEnum(RefundStatus).optional(),
  page: z.coerce.number().int().min(1).default(1),
});

export const notificationFilterSchema = z.object({
  isRead: z.enum(["true", "false"]).optional(),
  type: z.nativeEnum(NotificationType).optional(),
});
