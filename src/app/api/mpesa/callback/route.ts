import { mpesaCallbackSchema } from "@/lib/validations/mpesa";
import { fail, ok } from "@/lib/utils/http";
import { handleMpesaCallback } from "@/server/services/payment.service";

export async function POST(request: Request) {
  try {
    const raw = await request.json();
    const payload = mpesaCallbackSchema.parse(raw);
    const result = await handleMpesaCallback(payload);

    return ok({ result });
  } catch (error) {
    return fail(error instanceof Error ? error.message : "Invalid callback payload", 400);
  }
}
