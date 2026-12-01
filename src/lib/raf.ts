/**
 * Un único bucle requestAnimationFrame compartido, con delta time.
 * Se detiene solo cuando no hay suscriptores o la pestaña está oculta.
 */
export type FrameCallback = (dtMs: number, nowMs: number) => void;

interface Subscriber {
  fn: FrameCallback;
  /** Intervalo mínimo entre llamadas (ms); 0 = cada frame. */
  minIntervalMs: number;
  last: number;
  active: boolean;
}

const subscribers = new Set<Subscriber>();
let rafId = 0;
let running = false;
let visibilityBound = false;

function frame(ts: number): void {
  rafId = 0;
  if (!running) return;
  subscribers.forEach((s) => {
    if (!s.active) return;
    const since = ts - s.last;
    if (s.minIntervalMs > 0 && since < s.minIntervalMs - 1) return;
    s.last = ts;
    s.fn(since > 100 ? 100 : since, ts);
  });
  rafId = requestAnimationFrame(frame);
}

function start(): void {
  if (running || typeof window === "undefined" || document.hidden || subscribers.size === 0) return;
  running = true;
  const t0 = performance.now();
  subscribers.forEach((s) => {
    s.last = t0;
  });
  rafId = requestAnimationFrame(frame);
}

function stop(): void {
  running = false;
  if (rafId) cancelAnimationFrame(rafId);
  rafId = 0;
}

function onVisibility(): void {
  if (document.hidden) stop();
  else start();
}

export interface RafHandle {
  /** Pausa/reanuda esta suscripción (p. ej. fuera de viewport). */
  setActive(active: boolean): void;
  unsubscribe(): void;
}

export function subscribeRaf(fn: FrameCallback, opts: { maxFps?: number } = {}): RafHandle {
  const sub: Subscriber = {
    fn,
    minIntervalMs: opts.maxFps ? 1000 / opts.maxFps : 0,
    last: typeof performance !== "undefined" ? performance.now() : 0,
    active: true,
  };
  subscribers.add(sub);
  if (!visibilityBound && typeof document !== "undefined") {
    document.addEventListener("visibilitychange", onVisibility);
    visibilityBound = true;
  }
  start();
  return {
    setActive(active) {
      sub.active = active;
    },
    unsubscribe() {
      subscribers.delete(sub);
      if (subscribers.size === 0) stop();
    },
  };
}
