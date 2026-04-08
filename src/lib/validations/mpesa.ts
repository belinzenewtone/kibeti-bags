import { z } from "zod";

export const mpesaInitiateSchema = z.object({
  workflow: z.enum(["DIRECT_PURCHASE", "RESERVATION_DEPOSIT", "RESERVATION_BALANCE"]),
  orderId: z.string().cuid().optional(),
  reservationToken: z.string().optional(),
  phoneNumber: z.string().regex(/^2547\d{8}$/),
  amount: z.number().int().min(1).optional(),
  accountReference: z.string().min(3).max(64).optional(),
  transactionDesc: z.string().min(3).max(100).optional(),
});

export const mpesaCallbackSchema = z.object({
  Body: z.object({
    stkCallback: z.object({
      MerchantRequestID: z.string().optional(),
      CheckoutRequestID: z.string(),
      ResultCode: z.number(),
      ResultDesc: z.string(),
      CallbackMetadata: z
        .object({
          Item: z.array(
            z.object({
              Name: z.string(),
              Value: z.union([z.string(), z.number()]).optional(),
            }),
          ),
        })
        .optional(),
    }),
  }),
});

export const mpesaVerifySchema = z.object({
  checkoutRequestId: z.string().min(10),
});

export type MpesaCallbackInput = z.infer<typeof mpesaCallbackSchema>;
