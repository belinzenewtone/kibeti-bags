import type { ReactNode } from "react";
import { StorefrontHeader } from "@/components/storefront/header";
import { StorefrontFooter } from "@/components/storefront/footer";

export const dynamic = "force-dynamic";

export default function StorefrontLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      <StorefrontHeader />
      <main>{children}</main>
      <StorefrontFooter />
    </div>
  );
}
