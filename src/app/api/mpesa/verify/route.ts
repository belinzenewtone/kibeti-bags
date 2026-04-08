import { mpesaVerifySchema } from "@/lib/validations/mpesa";
import { fail, ok } from "@/lib/utils/http";
import { verifyMpesaPayment } from "@/server/services/payment.service";

export async function POST(request: Request) {
  try {
    const payload = mpesaVerifySchema.parse(await request.json());
    const result = await verifyMpesaPayment(payload.checkoutRequestId);
    return ok({ result });
  } catch (error) {
    return fail(error instanceof Error ? error.message : "Unable to verify payment", 400);
  }
}
