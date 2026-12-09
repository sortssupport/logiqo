import { useCallback, useEffect, useRef, useState } from 'react';

/** Calls cb with delta seconds every animation frame while active. */
export function useGameLoop(cb: (dt: number) => void, active: boolean) {
  const cbRef = useRef(cb);
  cbRef.current = cb;
  useEffect(() => {
    if (!active) return;
    let raf = 0;
    let last = performance.now();
    const frame = (now: number) => {
      // rAF timestamps can precede the performance.now() taken at setup, so clamp below at 0
      const dt = Math.max(0, Math.min(0.05, (now - last) / 1000));
      last = now;
      cbRef.current(dt);
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [active]);
}

export function useInterval(cb: () => void, ms: number | null) {
  const cbRef = useRef(cb);
  cbRef.current = cb;
  useEffect(() => {
    if (ms === null) return;
    const id = setInterval(() => cbRef.current(), ms);
    return () => clearInterval(id);
  }, [ms]);
}

/** Elapsed seconds counter that only advances while running. */
export function useStopwatch(running: boolean) {
  const [secs, setSecs] = useState(0);
  useInterval(() => setSecs((s) => s + 1), running ? 1000 : null);
  const reset = useCallback(() => setSecs(0), []);
  return [secs, reset, setSecs] as const;
}

/** Global keydown listener; latest handler always used. */
export function useKeyDown(handler: (e: KeyboardEvent) => void, enabled = true) {
  const ref = useRef(handler);
  ref.current = handler;
  useEffect(() => {
    if (!enabled) return;
    const h = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT') && !t.dataset.gameInput) return;
      ref.current(e);
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [enabled]);
}

export function useKeyUp(handler: (e: KeyboardEvent) => void) {
  const ref = useRef(handler);
  ref.current = handler;
  useEffect(() => {
    const h = (e: KeyboardEvent) => ref.current(e);
    window.addEventListener('keyup', h);
    return () => window.removeEventListener('keyup', h);
  }, []);
}

export type SwipeDir = 'up' | 'down' | 'left' | 'right';
/** Detect swipe gestures on an element. */
export function useSwipe(ref: React.RefObject<HTMLElement | null>, onSwipe: (d: SwipeDir) => void, minDist = 24) {
  const cb = useRef(onSwipe);
  cb.current = onSwipe;
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let sx = 0, sy = 0, active = false;
    const start = (e: TouchEvent) => {
      const t = e.touches[0];
      sx = t.clientX; sy = t.clientY; active = true;
    };
    const move = (e: TouchEvent) => {
      if (active) e.preventDefault();
    };
    const end = (e: TouchEvent) => {
      if (!active) return;
      active = false;
      const t = e.changedTouches[0];
      const dx = t.clientX - sx, dy = t.clientY - sy;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < minDist) return;
      if (Math.abs(dx) > Math.abs(dy)) cb.current(dx > 0 ? 'right' : 'left');
      else cb.current(dy > 0 ? 'down' : 'up');
    };
    el.addEventListener('touchstart', start, { passive: true });
    el.addEventListener('touchmove', move, { passive: false });
    el.addEventListener('touchend', end);
    return () => {
      el.removeEventListener('touchstart', start);
      el.removeEventListener('touchmove', move);
      el.removeEventListener('touchend', end);
    };
  }, [ref, minDist]);
}

/** Pause callback when the tab is hidden. */
export function useAutoPause(onHide: () => void) {
  const ref = useRef(onHide);
  ref.current = onHide;
  useEffect(() => {
    const h = () => { if (document.hidden) ref.current(); };
    document.addEventListener('visibilitychange', h);
    return () => document.removeEventListener('visibilitychange', h);
  }, []);
}

/** Best score kept in JS memory for this browser tab only (never persisted). */
const bests = new Map<string, number>();
export function useSessionBest(key: string, lowerIsBetter = false) {
  const [best, setBest] = useState<number | null>(bests.has(key) ? bests.get(key)! : null);
  const submit = useCallback(
    (v: number) => {
      const cur = bests.get(key);
      if (cur === undefined || (lowerIsBetter ? v < cur : v > cur)) {
        bests.set(key, v);
        setBest(v);
        return true;
      }
      return false;
    },
    [key, lowerIsBetter],
  );
  return [best, submit] as const;
}

/** Set up a HiDPI canvas with a fixed logical resolution. */
export function useCanvas(width: number, height: number) {
  const ref = useRef<HTMLCanvasElement>(null);
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    c.width = width * dpr;
    c.height = height * dpr;
    const ctx = c.getContext('2d');
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctxRef.current = ctx;
  }, [width, height]);
  const getCtx = useCallback(() => {
    if (!ctxRef.current && ref.current) {
      const c = ref.current;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      c.width = width * dpr;
      c.height = height * dpr;
      const ctx = c.getContext('2d');
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctxRef.current = ctx;
    }
    return ctxRef.current;
  }, [width, height]);
  /** Convert a pointer event to logical canvas coordinates. */
  const toLocal = useCallback(
    (clientX: number, clientY: number) => {
      const c = ref.current;
      if (!c) return { x: 0, y: 0 };
      const r = c.getBoundingClientRect();
      return { x: ((clientX - r.left) / r.width) * width, y: ((clientY - r.top) / r.height) * height };
    },
    [width, height],
  );
  return { ref, getCtx, toLocal };
}

export { useSeo } from './seo';
export type { SeoOptions } from './seo';
