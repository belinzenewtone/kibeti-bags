import { z } from "zod";
import { requireAdminSession } from "@/lib/auth/session";
import { fail, ok } from "@/lib/utils/http";
import { prisma } from "@/lib/prisma/client";
import { appendAuditLog } from "@/server/services/audit.service";

const schema = z.object({
  internalNote: z.string().trim().max(320),
});

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const session = await requireAdminSession();
    const { id } = await context.params;
    const payload = schema.parse(await request.json());

    const order = await prisma.order.update({
      where: { id },
      data: {
        internalNote: payload.internalNote,
      },
    });

    await appendAuditLog({
      adminUserId: session.adminUser.id,
      action: "order.note_updated",
      entityType: "Order",
      entityId: id,
      metadata: { internalNote: payload.internalNote },
    });

    return ok({ order });
  } catch (error) {
    return fail(error instanceof Error ? error.message : "Unable to update note", 400);
  }
}
