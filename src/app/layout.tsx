import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@/app/globals.css";
import { BannerHost } from "@/components/ui/banner-host";

export const metadata: Metadata = {
  metadataBase: new URL("https://kibetibags.vercel.app"),
  title: {
    default: "Kibeti Bags",
    template: "%s | Kibeti Bags",
  },
  description:
    "Curated thrift handbag storefront with guest checkout, M-Pesa payment, and reservation deposits.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <BannerHost />
        {children}
      </body>
    </html>
  );
}
