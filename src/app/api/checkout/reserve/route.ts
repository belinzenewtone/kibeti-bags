import { reservationCheckoutSchema } from "@/lib/validations/checkout";
import { fail, ok } from "@/lib/utils/http";
import { createReservationDepositOrder } from "@/server/services/order.service";
import { initiateReservationDepositPayment } from "@/server/services/payment.service";

export async function POST(request: Request) {
  try {
    const payload = reservationCheckoutSchema.parse(await request.json());
    const { order } = await createReservationDepositOrder(payload);
    const stk = await initiateReservationDepositPayment(order.id, payload.phoneNumber);

    return ok({
      orderId: order.id,
      orderNumber: order.orderNumber,
      checkoutRequestId: stk.checkoutRequestId,
      message: stk.customerMessage,
    });
  } catch (error) {
    return fail(error instanceof Error ? error.message : "Unable to start reservation", 400);
  }
}
