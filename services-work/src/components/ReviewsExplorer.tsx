'use client';

import { useMemo, useState } from 'react';
import { Star } from 'lucide-react';
import type { Review } from '@/data/reviews';
import { isoDate, reviewServices, serviceOf, type ReviewService } from '@/data/review-services';
import { cn } from '@/lib/utils';

type Filter = 'all' | ReviewService;

function Stars() {
  return (
    <span className="flex gap-0.5" role="img" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-primary text-primary" aria-hidden />)}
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

/**
 * Service filter + review cards. Review text, reviewer, date and job label are rendered exactly as stored in
 * src/data/reviews.ts (no rewriting). Filters are buttons with aria-pressed; the result count is announced politely.
 */
export function ReviewsExplorer({ reviews }: { reviews: Review[] }) {
  const [filter, setFilter] = useState<Filter>('all');

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: reviews.length };
    for (const r of reviews) c[serviceOf(r)] = (c[serviceOf(r)] ?? 0) + 1;
    return c;
  }, [reviews]);

  const options: { id: Filter; label: string }[] = [
    { id: 'all', label: 'All reviews' },
    ...reviewServices.filter((s) => (counts[s.id] ?? 0) > 0),
  ];
  const shown = filter === 'all' ? reviews : reviews.filter((r) => serviceOf(r) === filter);
  const activeLabel = options.find((o) => o.id === filter)?.label ?? 'All reviews';

  return (
    <div>
      <div role="group" aria-label="Filter reviews by service" className="flex flex-wrap gap-2">
        {options.map((o) => {
          const active = filter === o.id;
          return (
            <button
              key={o.id}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(o.id)}
              className={cn(
                'btn-motion inline-flex min-h-11 items-center gap-2 rounded-btn border-2 px-4 font-heading text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
                active ? 'border-primary bg-primary text-white' : 'border-line bg-white text-primary [@media(hover:hover)]:hover:border-primary',
              )}
            >
              {o.label}
              <span className={cn('rounded-full px-2 py-0.5 text-xs tabular-nums', active ? 'bg-white/20 text-white' : 'bg-cream text-fg-soft')}>{counts[o.id] ?? 0}</span>
            </button>
          );
        })}
      </div>

      <p className="mt-4 text-sm text-fg-soft" role="status" aria-live="polite">
        Showing {shown.length} {shown.length === 1 ? 'review' : 'reviews'}{filter === 'all' ? '' : ` for ${activeLabel.toLowerCase()}`}.
      </p>

      <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5" aria-label={`Customer reviews: ${activeLabel}`}>
        {shown.map((r) => (
          <li key={r.job + r.date} className="flex">
            <figure className="flex w-full flex-col rounded-card border border-line bg-white p-5 shadow-card sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <Stars />
                <time dateTime={isoDate(r.date) || undefined} className="text-xs font-medium text-fg-soft">{r.date}</time>
              </div>
              <p className="mt-3 inline-flex w-fit rounded-full bg-cream px-3 py-1 text-xs font-bold text-primary">{r.job}</p>
              <blockquote className="mt-3 flex-1 text-[0.9375rem] leading-[1.7] text-fg">&ldquo;{r.text}&rdquo;</blockquote>
              <figcaption className="mt-4 flex min-w-0 items-center gap-1.5 border-t border-line pt-3 text-xs text-fg-soft">
                <GoogleG />
                <cite className="truncate text-sm font-semibold not-italic text-fg">{r.reviewer}</cite>
                <span aria-hidden className="flex-none">&middot;</span>
                <span className="flex-none">Google review</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  );
}
