'use client';

import { useEffect, useRef, useState } from 'react';
import { Pause, Play, Star } from 'lucide-react';
import { reviews } from '@/data/reviews';
import { Reveal } from '@/components/ui/Reveal';
import { ButtonLink } from '@/components/ui/Button';

function Stars() {
  return (
    <span className="flex gap-0.5" role="img" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-primary text-primary" aria-hidden />)}
    </span>
  );
}

/** Small multicolour Google "G" (decorative; the visible "Google review" text names the source). */
function GoogleG() {
  return (
    <svg viewBox="0 0 48 48" className="h-4 w-4 flex-none" aria-hidden focusable="false">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}

/** One compact review card. Wording is rendered exactly as stored in src/data/reviews.ts. */
function ReviewCard({ review }: { review: (typeof reviews)[number] }) {
  return (
    <li className="rv-card flex">
      <figure className="rv-figure flex w-full flex-col rounded-card border border-line bg-cream p-4 sm:p-5 shadow-card">
        <div className="flex items-center justify-between gap-3">
          <Stars />
          <time className="text-xs font-medium text-fg-soft">{review.date}</time>
        </div>
        <blockquote className="mt-2.5 flex-1 text-[0.9375rem] leading-[1.7] text-fg">&ldquo;{review.text}&rdquo;</blockquote>
        <figcaption className="mt-3 border-t border-line pt-2.5 leading-snug">
          <strong className="block font-heading text-base text-primary-dark">{review.job}</strong>
          <span className="mt-1 flex min-w-0 items-center gap-1.5 text-xs text-fg-soft">
            <GoogleG />
            <cite className="truncate text-sm font-semibold not-italic text-fg">{review.reviewer}</cite>
            <span aria-hidden className="flex-none">&middot;</span>
            <span className="flex-none">Google review</span>
          </span>
        </figcaption>
      </figure>
    </li>
  );
}

function ReviewGroup({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="rv-group" aria-hidden={hidden || undefined} aria-label={hidden ? undefined : 'Customer reviews'}>
      {reviews.map((r) => <ReviewCard key={r.job + r.date} review={r} />)}
    </ul>
  );
}

/**
 * Continuously moving review strip: a pure CSS marquee (see "Testimonials marquee" in globals.css).
 * - The review list is rendered twice back to back and the track slides RIGHT (left to right) by exactly one list width,
 *   so the loop restarts invisibly. No JavaScript timers drive the movement.
 * - The strip is full-width and edge-to-edge (it sits outside the page container) with no fade masks.
 * - Hovering (mouse) or keyboard-focusing the strip pauses it; moving away resumes it from the same spot.
 *   The hovered card also lifts 10px with a soft shadow (CSS only; no popups or windows).
 *   Touch devices keep scrolling, since there is no hover on a phone.
 * - Off screen, the animation is paused (one IntersectionObserver, no polling) so it costs nothing.
 * - A small pause/play button lets anyone stop the motion (WCAG 2.2.2).
 * - With prefers-reduced-motion, the strip becomes a static grid of every review and the duplicate is removed.
 */
export function Testimonials() {
  const stripRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const el = stripRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([e]) => { el.dataset.offscreen = e.isIntersecting ? 'false' : 'true'; });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id="reviews" aria-labelledby="reviews-title" className="section overflow-x-clip bg-white">
      <div className="container-x">
        <Reveal className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">Testimonials</p>
            <h2 id="reviews-title" className="h2">What People Say About Us</h2>
          </div>
          <div className="flex items-center gap-3">
            <p className="text-sm text-fg-soft">Reviews shown exactly as posted by customers on Google.</p>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-pressed={paused}
              aria-label={paused ? 'Resume scrolling reviews' : 'Pause scrolling reviews'}
              className="rv-pause btn-motion grid h-9 w-9 flex-none place-items-center rounded-full border-2 border-primary bg-white text-primary hover:bg-primary hover:text-white"
            >
              {paused ? <Play className="h-4 w-4" aria-hidden /> : <Pause className="h-4 w-4" aria-hidden />}
            </button>
          </div>
        </Reveal>

      </div>

      {/* Full-width, edge-to-edge strip: deliberately outside .container-x so it spans the whole screen at every width. */}
      <Reveal index={1} className="section-body">
        <div ref={stripRef} className="rv-marquee" data-paused={paused} data-offscreen="false">
          <div
            className="rv-viewport focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[-3px] focus-visible:outline-primary"
            role="region"
            aria-label="Customer reviews carousel. Pause the automatic movement with the button above."
            tabIndex={0}
          >
            <div className="rv-track">
              <ReviewGroup />
              <ReviewGroup hidden />
            </div>
          </div>
        </div>

        <div className="container-x">
          <ButtonLink href="/reviews/" variant="primary" className="mt-5 w-full justify-center sm:mx-auto sm:flex sm:w-fit">Read our customer reviews</ButtonLink>
        </div>
      </Reveal>
    </section>
  );
}
