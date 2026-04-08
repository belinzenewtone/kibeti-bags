import { z } from "zod";
import { requireAdminSession } from "@/lib/auth/session";
import { fail, ok } from "@/lib/utils/http";
import { updateReservationAdminNote } from "@/server/services/reservation.service";

const schema = z.object({
  adminNote: z.string().trim().min(1).max(600),
});

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const session = await requireAdminSession();
    const { id } = await context.params;
    const payload = schema.parse(await request.json());
    const reservation = await updateReservationAdminNote(id, payload.adminNote, session.adminUser.id);
    return ok({ reservation });
  } catch (error) {
    return fail(error instanceof Error ? error.message : "Unable to update note", 400);
  }
}
