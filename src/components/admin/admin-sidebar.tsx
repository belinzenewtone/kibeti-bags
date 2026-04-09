"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { adminLinks, isAdminRouteActive } from "@/components/admin/admin-nav-links";
import { cn } from "@/lib/utils";

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-72 shrink-0 border-r border-[var(--border)] bg-[var(--background-secondary)] px-5 py-6 lg:block">
      <Link href="/admin" className="px-2 font-serif text-2xl text-[var(--text-primary)]">
        Kibeti Admin
      </Link>
      <nav className="mt-8 space-y-1">
        {adminLinks.map((link) => {
          const active = isAdminRouteActive(pathname, link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "block rounded-md border-l-2 px-3 py-2 text-sm transition",
                active
                  ? "border-[var(--accent)] bg-[var(--surface-soft)] text-[var(--text-primary)]"
                  : "border-transparent text-[var(--text-muted)] hover:bg-[var(--surface-soft)] hover:text-[var(--text-primary)]",
              )}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
