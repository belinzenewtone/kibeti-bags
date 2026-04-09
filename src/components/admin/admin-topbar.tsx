"use client";

import Link from "next/link";
import { LogOut } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { adminLinks, isAdminRouteActive } from "@/components/admin/admin-nav-links";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type AdminTopbarProps = {
  adminName: string;
};

export function AdminTopbar({ adminName }: AdminTopbarProps) {
  const router = useRouter();
  const pathname = usePathname();

  async function signOut() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
  }

  return (
    <div className="border-b border-[var(--border)]">
      <div className="flex items-center justify-between gap-3 px-3 py-3 sm:px-4 md:px-6">
        <div className="min-w-0">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--text-muted)]">Admin Panel</p>
          <p className="truncate text-sm text-[var(--text-secondary)]">Signed in as {adminName}</p>
        </div>
        <Button variant="secondary" size="sm" onClick={signOut}>
          <LogOut className="h-4 w-4" />
          <span className="hidden sm:inline">Logout</span>
        </Button>
      </div>

      <nav className="overflow-x-auto border-t border-[var(--border)] px-3 py-3 sm:px-4 lg:hidden">
        <div className="flex min-w-max items-center gap-5 text-sm">
          {adminLinks.map((link) => {
            const active = isAdminRouteActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative whitespace-nowrap pb-1 transition",
                  active
                    ? "text-[var(--text-primary)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
                )}
              >
                {link.label}
                <span
                  className={cn(
                    "absolute -bottom-1 left-0 h-[2px] bg-[var(--accent)] transition-all",
                    active ? "w-full opacity-100" : "w-0 opacity-0",
                  )}
                  aria-hidden="true"
                />
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
