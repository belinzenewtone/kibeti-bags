"use client";

import { useEffect, useState } from "react";
import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";
import { flushQueuedBanners, subscribeToBanners, type BannerPayload } from "@/lib/feedback/banner-events";
import { cn } from "@/lib/utils";

type ActiveBanner = Required<Pick<BannerPayload, "id" | "message" | "tone" | "durationMs">>;

const toneStyles: Record<ActiveBanner["tone"], string> = {
  success: "border-[var(--success)] bg-[var(--success)]/20 text-[#d2f2d8]",
  info: "border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)]",
  warning: "border-[var(--warning)] bg-[var(--warning)]/20 text-[#ffe2b8]",
  danger: "border-[var(--danger)] bg-[var(--danger)]/20 text-[#ffd2ca]",
};

function toneIcon(tone: ActiveBanner["tone"]) {
  if (tone === "success") return <CheckCircle2 className="h-4 w-4" />;
  if (tone === "warning") return <AlertCircle className="h-4 w-4" />;
  if (tone === "danger") return <AlertCircle className="h-4 w-4" />;
  return <Info className="h-4 w-4" />;
}

function getInitialBanners(): ActiveBanner[] {
  if (typeof window === "undefined") {
    return [];
  }

  const queued = flushQueuedBanners();
  return queued.map((banner) => ({
    id: banner.id ?? `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    message: banner.message,
    tone: banner.tone ?? "info",
    durationMs: banner.durationMs ?? 3200,
  }));
}

export function BannerHost() {
  const [banners, setBanners] = useState<ActiveBanner[]>(() => getInitialBanners());

  useEffect(() => {
    return subscribeToBanners((banner) => {
      setBanners((current) => [
        ...current,
        {
          id: banner.id ?? `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          message: banner.message,
          tone: banner.tone ?? "info",
          durationMs: banner.durationMs ?? 3200,
        },
      ]);
    });
  }, []);

  useEffect(() => {
    if (banners.length === 0) {
      return;
    }

    const timers = banners.map((banner) =>
      window.setTimeout(() => {
        setBanners((current) => current.filter((entry) => entry.id !== banner.id));
      }, banner.durationMs),
    );

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [banners]);

  if (banners.length === 0) {
    return null;
  }

  return (
    <div className="pointer-events-none fixed inset-x-0 top-4 z-[120] mx-auto flex w-full max-w-xl flex-col gap-2 px-3 md:top-6">
      {banners.map((banner) => (
        <div
          key={banner.id}
          className={cn(
            "pointer-events-auto flex items-center justify-between gap-3 rounded-md border px-4 py-3 shadow-sm backdrop-blur-sm transition",
            toneStyles[banner.tone],
          )}
          role="status"
          aria-live="polite"
        >
          <div className="flex min-w-0 items-center gap-2 text-sm">
            {toneIcon(banner.tone)}
            <p className="truncate">{banner.message}</p>
          </div>
          <button
            type="button"
            className="rounded p-1 opacity-80 transition hover:opacity-100"
            onClick={() => setBanners((current) => current.filter((entry) => entry.id !== banner.id))}
            aria-label="Dismiss message"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ))}
    </div>
  );
}
