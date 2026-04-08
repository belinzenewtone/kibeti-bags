"use client";

import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

type AdminTopbarProps = {
  adminName: string;
};

export function AdminTopbar({ adminName }: AdminTopbarProps) {
  const router = useRouter();

  async function signOut() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
  }

  return (
    <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-3 md:px-6">
      <p className="text-sm text-[var(--text-muted)]">Signed in as {adminName}</p>
      <Button variant="secondary" size="sm" onClick={signOut}>
        <LogOut className="h-4 w-4" />
        Logout
      </Button>
    </div>
  );
}
