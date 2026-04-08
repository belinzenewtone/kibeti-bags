import { requireAdminSession } from "@/lib/auth/session";
import { fail, ok } from "@/lib/utils/http";
import { deliveryZoneUpdateSchema } from "@/lib/validations/delivery-zone";
import { deleteDeliveryZone, updateDeliveryZone } from "@/server/services/delivery-zone.service";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const session = await requireAdminSession();
    const { id } = await context.params;
    const payload = deliveryZoneUpdateSchema.parse({ ...(await request.json()), id });
    const zone = await updateDeliveryZone(payload, session.adminUser.id);
    return ok({ zone });
  } catch (error) {
    return fail(error instanceof Error ? error.message : "Unable to update destination", 400);
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const session = await requireAdminSession();
    const { id } = await context.params;
    await deleteDeliveryZone(id, session.adminUser.id);
    return ok({ success: true });
  } catch (error) {
    return fail(error instanceof Error ? error.message : "Unable to delete destination", 400);
  }
}
