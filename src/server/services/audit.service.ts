import { prisma } from "@/lib/prisma/client";

type AuditInput = {
  adminUserId?: string;
  action: string;
  entityType: string;
  entityId?: string;
  metadata?: unknown;
};

export async function appendAuditLog(input: AuditInput) {
  return prisma.auditLog.create({
    data: {
      adminUserId: input.adminUserId,
      action: input.action,
      entityType: input.entityType,
      entityId: input.entityId,
      metadata: input.metadata as object | undefined,
    },
  });
}
