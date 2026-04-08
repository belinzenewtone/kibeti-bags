import { redirect } from "next/navigation";
import { AdminRole } from "@prisma/client";
import { prisma } from "@/lib/prisma/client";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function getAdminSession() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user?.id || !user.email) {
    return null;
  }

  const adminUser = await prisma.adminUser.findUnique({
    where: { authUserId: user.id },
  });

  if (!adminUser) {
    return null;
  }

  return { authUser: user, adminUser };
}

export async function requireAdminSession() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }
  return session;
}

export async function requireAdminRole(roles: AdminRole | AdminRole[]) {
  const session = await requireAdminSession();
  const allowedRoles = Array.isArray(roles) ? roles : [roles];
  if (!allowedRoles.includes(session.adminUser.role)) {
    redirect("/admin/login");
  }
  return session;
}
