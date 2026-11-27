'use client';

import { useEffect, useRef } from 'react';

/** Stable, single-render statistics (no animation). Kept for any caller that wants a plain formatted number. */
export function CountUp({ value, decimals = 0, suffix = '', className }: { value: number; decimals?: number; suffix?: string; duration?: number; className?: string }) {
  return <span className={`tabular-nums ${className ?? ''}`}>{value.toFixed(decimals)}{suffix}</span>;
}

/**
 * Display strings such as "17", "4.7" or "690+" that count up once, the first time they scroll into view.
 *  - The server (and any visitor without JavaScript) renders the FINAL value, so the number is always correct and visible.
 *  - After hydration the visible text is written straight into the DOM (no React state, no re-render, no hydration mismatch).
 *  - No layout shift: an invisible copy of the final value sizes the box, and tabular-nums keeps every digit the same width.
 *  - The decimal and the "+" are kept for the whole count ("3.4" ... "4.7", "412+" ... "690+").
 *  - Reduced motion, or no IntersectionObserver: nothing animates, the final value just stays.
 *  - Screen readers get the final value only (the animated and sizing copies are aria-hidden).
 *  - Plays once: the observer is disconnected as soon as the count starts.
 */
export function StatNumber({ text, from, duration = 1100 }: { text: string; from?: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const m = /^(\d+(?:\.(\d+))?)(\D*)$/.exec(text.trim());
    if (!m) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;

    const end = parseFloat(m[1]);
    const decimals = m[2]?.length ?? 0;
    const suffix = m[3];
    const start = from ?? (decimals ? Math.max(0, Math.floor(end) - 1) : 0);
    const fmt = (v: number) => v.toFixed(decimals) + suffix;

    el.textContent = fmt(start);
    let raf = 0;
    let t0 = 0;
    const step = (t: number) => {
      if (!t0) t0 = t;
      const p = Math.min(1, (t - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      if (p < 1) { el.textContent = fmt(start + (end - start) * eased); raf = requestAnimationFrame(step); }
      else el.textContent = text; // exact final string, never a rounding artefact
    };
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      raf = requestAnimationFrame(step);
    }, { threshold: 0.4 });
    io.observe(el);

    return () => { io.disconnect(); cancelAnimationFrame(raf); el.textContent = text; };
  }, [text, from, duration]);

  return (
    <span className="inline-grid justify-items-center tabular-nums">
      <span className="sr-only">{text}</span>
      <span aria-hidden className="invisible col-start-1 row-start-1">{text}</span>
      <span ref={ref} aria-hidden className="col-start-1 row-start-1">{text}</span>
    </span>
  );
}
