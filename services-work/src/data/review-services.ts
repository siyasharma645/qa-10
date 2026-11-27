import type { Review } from '@/data/reviews';

/**
 * Service filters for the Reviews page.
 * Nothing new is written about any review: each review is placed in a filter using only the `job` label that is already
 * stored with it in src/data/reviews.ts. A review's wording, date, reviewer and job label are never changed.
 */
export type ReviewService = 'water-heaters' | 'sewer-drains' | 'plumbing-repairs' | 'electrical';

export const reviewServices: { id: ReviewService; label: string }[] = [
  { id: 'water-heaters', label: 'Water heaters' },
  { id: 'sewer-drains', label: 'Sewer & drains' },
  { id: 'plumbing-repairs', label: 'Plumbing repairs' },
  { id: 'electrical', label: 'Electrical' },
];

/** Keyed by the review's existing `job` label. */
const byJob: Record<string, ReviewService> = {
  'Water heater & pressure valve': 'water-heaters',
  'Water heater replacement': 'water-heaters',
  'Sewer backup': 'sewer-drains',
  '114-year-old cast iron sewer stack': 'sewer-drains',
  'Sump pump & pipe repair': 'plumbing-repairs',
  'Hose bib & bathtub caulking': 'plumbing-repairs',
  'Plumbing repairs': 'plumbing-repairs',
  'Electrical (doorbell voltage)': 'electrical',
};

/** A review whose job label is not listed above still appears (under "All" and "Plumbing repairs") instead of being dropped. */
export const serviceOf = (r: Review): ReviewService => byJob[r.job] ?? 'plumbing-repairs';

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/** "20 October 2026" -> "2026-10-20" (for the <time> element and for newest-first ordering). */
export function isoDate(date: string): string {
  const m = date.match(/^(\d{1,2}) ([A-Za-z]+) (\d{4})$/);
  const month = m ? MONTHS.indexOf(m[2]) : -1;
  if (!m || month === -1) return '';
  return `${m[3]}-${String(month + 1).padStart(2, '0')}-${m[1].padStart(2, '0')}`;
}
