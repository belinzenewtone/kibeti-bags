import { AdminRole } from "@prisma/client";
import { env } from "@/lib/env";
import { prisma } from "@/lib/prisma/client";
import { supabaseAdmin } from "@/lib/supabase/admin";

export async function ensureOwnerAdmin() {
  const { data: existingUsers } = await supabaseAdmin.auth.admin.listUsers({ page: 1, perPage: 200 });
  const existingOwner = existingUsers.users.find((user) => user.email === env.ADMIN_OWNER_EMAIL);

  const ownerUser =
    existingOwner ??
    (
      await supabaseAdmin.auth.admin.createUser({
        email: env.ADMIN_OWNER_EMAIL,
        password: `${Math.random().toString(36).slice(2)}A!9`,
        email_confirm: true,
      })
    ).data.user;

  if (!ownerUser?.id) {
    throw new Error("Failed to bootstrap owner admin user");
  }

  await prisma.adminUser.upsert({
    where: { authUserId: ownerUser.id },
    create: {
      authUserId: ownerUser.id,
      email: env.ADMIN_OWNER_EMAIL,
      fullName: env.ADMIN_OWNER_NAME,
      role: AdminRole.OWNER,
    },
    update: {
      email: env.ADMIN_OWNER_EMAIL,
      fullName: env.ADMIN_OWNER_NAME,
      role: AdminRole.OWNER,
    },
  });
}
