import { requireAdminSession } from "@/lib/auth/session";
import { fail, ok } from "@/lib/utils/http";
import { markNotificationRead } from "@/lib/notifications/service";

export async function PATCH(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    await requireAdminSession();
    const { id } = await context.params;
    const notification = await markNotificationRead(id);
    return ok({ notification });
  } catch (error) {
    return fail(error instanceof Error ? error.message : "Unable to update notification", 400);
  }
}
