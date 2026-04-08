import { requireAdminSession } from "@/lib/auth/session";
import { fail, ok } from "@/lib/utils/http";
import { deliveryZoneCreateSchema } from "@/lib/validations/delivery-zone";
import { createDeliveryZone } from "@/server/services/delivery-zone.service";

export async function POST(request: Request) {
  try {
    const session = await requireAdminSession();
    const payload = deliveryZoneCreateSchema.parse(await request.json());
    const zone = await createDeliveryZone(payload, session.adminUser.id);
    return ok({ zone }, 201);
  } catch (error) {
    return fail(error instanceof Error ? error.message : "Unable to create destination", 400);
  }
}
