"use client";

export type BannerTone = "success" | "info" | "warning" | "danger";

export type BannerPayload = {
  id?: string;
  message: string;
  tone?: BannerTone;
  durationMs?: number;
};

export const APP_BANNER_EVENT = "kibeti:banner";
const BANNER_QUEUE_KEY = "kibeti:banner:queue";

function createBannerId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function emitBanner(payload: BannerPayload) {
  const eventPayload: BannerPayload = {
    id: payload.id ?? createBannerId(),
    tone: payload.tone ?? "info",
    durationMs: payload.durationMs ?? 3200,
    message: payload.message,
  };

  window.dispatchEvent(
    new CustomEvent<BannerPayload>(APP_BANNER_EVENT, {
      detail: eventPayload,
    }),
  );
}

export function queueBannerForNextPage(payload: BannerPayload) {
  const eventPayload: BannerPayload = {
    id: payload.id ?? createBannerId(),
    tone: payload.tone ?? "info",
    durationMs: payload.durationMs ?? 3200,
    message: payload.message,
  };

  const existing = sessionStorage.getItem(BANNER_QUEUE_KEY);
  const parsed = existing ? ((JSON.parse(existing) as BannerPayload[]) ?? []) : [];
  parsed.push(eventPayload);
  sessionStorage.setItem(BANNER_QUEUE_KEY, JSON.stringify(parsed));
}

export function flushQueuedBanners() {
  const existing = sessionStorage.getItem(BANNER_QUEUE_KEY);
  if (!existing) {
    return [];
  }

  sessionStorage.removeItem(BANNER_QUEUE_KEY);
  return (JSON.parse(existing) as BannerPayload[]) ?? [];
}

export function subscribeToBanners(listener: (payload: BannerPayload) => void) {
  const handler = (event: Event) => {
    const customEvent = event as CustomEvent<BannerPayload>;
    listener(customEvent.detail);
  };

  window.addEventListener(APP_BANNER_EVENT, handler);

  return () => {
    window.removeEventListener(APP_BANNER_EVENT, handler);
  };
}
