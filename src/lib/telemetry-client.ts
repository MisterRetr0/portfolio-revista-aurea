"use client";

import type { Mood, TelemetryType } from "@/types";

export interface ClientEvent {
  type: TelemetryType;
  path: string;
  section?: string;
  project?: string;
  mood?: Mood;
  ms?: number;
}

const ENDPOINT = "/api/telemetry";
const MAX_BATCH = 20;
const queue: ClientEvent[] = [];
let bound = false;

function dnt(): boolean {
  return typeof navigator !== "undefined" && navigator.doNotTrack === "1";
}

function sessionId(): string {
  try {
    let sid = sessionStorage.getItem("aurea:sid");
    if (!sid) {
      sid = Array.from(crypto.getRandomValues(new Uint8Array(12)), (b) => b.toString(16).padStart(2, "0")).join("");
      sessionStorage.setItem("aurea:sid", sid);
    }
    return sid;
  } catch {
    return "anon";
  }
}

function send(events: ClientEvent[]): void {
  if (events.length === 0) return;
  const body = JSON.stringify({ sid: sessionId(), events });
  try {
    const blob = new Blob([body], { type: "application/json" });
    if (typeof navigator.sendBeacon === "function" && navigator.sendBeacon(ENDPOINT, blob)) return;
  } catch {
    /* cae a fetch */
  }
  void fetch(ENDPOINT, { method: "POST", body, keepalive: true, headers: { "content-type": "application/json" } }).catch(
    () => undefined,
  );
}

export function flushTelemetry(): void {
  while (queue.length > 0) send(queue.splice(0, MAX_BATCH));
}

function bind(): void {
  if (bound || typeof document === "undefined") return;
  bound = true;
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") flushTelemetry();
  });
  window.addEventListener("pagehide", flushTelemetry);
}

export function track(event: ClientEvent): void {
  if (typeof window === "undefined" || dnt()) return;
  bind();
  queue.push(event);
  if (queue.length >= MAX_BATCH) flushTelemetry();
}
