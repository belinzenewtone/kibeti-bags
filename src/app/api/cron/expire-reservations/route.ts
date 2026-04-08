import { env } from "@/lib/env";
import { fail, ok } from "@/lib/utils/http";
import { expireActiveReservations } from "@/server/services/cron.service";

export async function GET(request: Request) {
  const auth = request.headers.get("authorization");
  if (auth !== `Bearer ${env.CRON_SECRET}`) {
    return fail("Unauthorized", 401);
  }

  const result = await expireActiveReservations(new Date());
  return ok(result);
}
