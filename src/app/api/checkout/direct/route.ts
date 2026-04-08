import { directCheckoutSchema } from "@/lib/validations/checkout";
import { fail, ok } from "@/lib/utils/http";
import { createDirectPurchaseOrder } from "@/server/services/order.service";
import { initiateDirectOrderPayment } from "@/server/services/payment.service";

export async function POST(request: Request) {
  try {
    const payload = directCheckoutSchema.parse(await request.json());
    const order = await createDirectPurchaseOrder(payload);
    const stk = await initiateDirectOrderPayment(order.id, payload.phoneNumber);

    return ok({
      orderId: order.id,
      orderNumber: order.orderNumber,
      checkoutRequestId: stk.checkoutRequestId,
      message: stk.customerMessage,
    });
  } catch (error) {
    return fail(error instanceof Error ? error.message : "Unable to start checkout", 400);
  }
}
