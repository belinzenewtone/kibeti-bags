import { RefundStatus } from "@prisma/client";
import { z } from "zod";
import { requireAdminSession } from "@/lib/auth/session";
import { fail, ok } from "@/lib/utils/http";
import { updateRefundStatus } from "@/server/services/reservation.service";

const schema = z.object({
  refundStatus: z.nativeEnum(RefundStatus),
});

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const session = await requireAdminSession();
    const { id } = await context.params;
    const payload = schema.parse(await request.json());
    const reservation = await updateRefundStatus(id, payload.refundStatus, session.adminUser.id);
    return ok({ reservation });
  } catch (error) {
    return fail(error instanceof Error ? error.message : "Unable to update refund status", 400);
  }
}
