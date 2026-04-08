import { prisma } from "@/lib/prisma/client";
import type { DeliveryZoneCreateInput, DeliveryZoneUpdateInput } from "@/lib/validations/delivery-zone";
import { appendAuditLog } from "@/server/services/audit.service";
import { createAdminNotification } from "@/lib/notifications/service";

export async function createDeliveryZone(input: DeliveryZoneCreateInput, adminUserId?: string) {
  const zone = await prisma.deliveryZone.create({
    data: {
      name: input.name,
      flatFee: input.flatFee,
      sortOrder: input.sortOrder,
      isActive: input.isActive,
    },
  });

  await Promise.all([
    appendAuditLog({
      adminUserId,
      action: "delivery-zone.created",
      entityType: "DeliveryZone",
      entityId: zone.id,
      metadata: { name: zone.name, flatFee: zone.flatFee, isActive: zone.isActive },
    }),
    createAdminNotification({
      type: "ITEM_MANUALLY_CHANGED",
      message: `Delivery destination added: ${zone.name}`,
      relatedEntityType: "DeliveryZone",
      relatedEntityId: zone.id,
    }),
  ]);

  return zone;
}

export async function updateDeliveryZone(input: DeliveryZoneUpdateInput, adminUserId?: string) {
  const zone = await prisma.deliveryZone.update({
    where: { id: input.id },
    data: {
      name: input.name,
      flatFee: input.flatFee,
      sortOrder: input.sortOrder,
      isActive: input.isActive,
    },
  });

  await Promise.all([
    appendAuditLog({
      adminUserId,
      action: "delivery-zone.updated",
      entityType: "DeliveryZone",
      entityId: zone.id,
      metadata: { name: zone.name, flatFee: zone.flatFee, isActive: zone.isActive },
    }),
    createAdminNotification({
      type: "ITEM_MANUALLY_CHANGED",
      message: `Delivery destination updated: ${zone.name}`,
      relatedEntityType: "DeliveryZone",
      relatedEntityId: zone.id,
    }),
  ]);

  return zone;
}

export async function deleteDeliveryZone(id: string, adminUserId?: string) {
  const deleted = await prisma.deliveryZone.delete({ where: { id } });

  await Promise.all([
    appendAuditLog({
      adminUserId,
      action: "delivery-zone.deleted",
      entityType: "DeliveryZone",
      entityId: deleted.id,
      metadata: { name: deleted.name, flatFee: deleted.flatFee },
    }),
    createAdminNotification({
      type: "ITEM_MANUALLY_CHANGED",
      message: `Delivery destination deleted: ${deleted.name}`,
      relatedEntityType: "DeliveryZone",
      relatedEntityId: deleted.id,
    }),
  ]);

  return deleted;
}
