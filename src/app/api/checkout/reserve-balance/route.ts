import { payReservationBalanceSchema } from "@/lib/validations/checkout";
import { fail, ok } from "@/lib/utils/http";
import { initiateReservationBalancePayment } from "@/server/services/payment.service";

export async function POST(request: Request) {
  try {
    const payload = payReservationBalanceSchema.parse(await request.json());
    const result = await initiateReservationBalancePayment(payload.token, payload.phoneNumber);

    return ok({
      orderId: result.orderId,
      reservationId: result.reservationId,
      orderNumber: result.orderNumber,
      checkoutRequestId: result.checkoutRequestId,
      message: result.customerMessage,
    });
  } catch (error) {
    return fail(error instanceof Error ? error.message : "Unable to process balance payment", 400);
  }
}
