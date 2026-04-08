import { mpesaInitiateSchema } from "@/lib/validations/mpesa";
import { fail, ok } from "@/lib/utils/http";
import {
  initiateDirectOrderPayment,
  initiateReservationBalancePayment,
  initiateReservationDepositPayment,
} from "@/server/services/payment.service";

export async function POST(request: Request) {
  try {
    const payload = mpesaInitiateSchema.parse(await request.json());

    if (payload.workflow === "DIRECT_PURCHASE") {
      if (!payload.orderId) {
        return fail("orderId is required", 400);
      }
      const result = await initiateDirectOrderPayment(payload.orderId, payload.phoneNumber);
      return ok(result);
    }

    if (payload.workflow === "RESERVATION_DEPOSIT") {
      if (!payload.orderId) {
        return fail("orderId is required", 400);
      }
      const result = await initiateReservationDepositPayment(payload.orderId, payload.phoneNumber);
      return ok(result);
    }

    if (!payload.reservationToken) {
      return fail("reservationToken is required", 400);
    }

    const result = await initiateReservationBalancePayment(payload.reservationToken, payload.phoneNumber);
    return ok(result);
  } catch (error) {
    return fail(error instanceof Error ? error.message : "Unable to initiate payment", 400);
  }
}
