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
  if (typeof window === "undefined") {
    return;
  }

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

function parseQueue(rawQueue: string | null): BannerPayload[] {
  if (!rawQueue) {
    return [];
  }

  try {
    const parsed = JSON.parse(rawQueue);
    return Array.isArray(parsed) ? (parsed as BannerPayload[]) : [];
  } catch {
    return [];
  }
}

export function queueBannerForNextPage(payload: BannerPayload) {
  if (typeof window === "undefined") {
    return;
  }

  const eventPayload: BannerPayload = {
    id: payload.id ?? createBannerId(),
    tone: payload.tone ?? "info",
    durationMs: payload.durationMs ?? 3200,
    message: payload.message,
  };

  try {
    const existing = window.sessionStorage.getItem(BANNER_QUEUE_KEY);
    const parsed = parseQueue(existing);
    parsed.push(eventPayload);
    window.sessionStorage.setItem(BANNER_QUEUE_KEY, JSON.stringify(parsed));
  } catch {
    emitBanner(eventPayload);
  }
}

export function flushQueuedBanners() {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const existing = window.sessionStorage.getItem(BANNER_QUEUE_KEY);
    if (!existing) {
      return [];
    }

    window.sessionStorage.removeItem(BANNER_QUEUE_KEY);
    return parseQueue(existing);
  } catch {
    return [];
  }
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
