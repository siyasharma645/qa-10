import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ChevronRight, Phone, Star } from 'lucide-react';
import { reviews } from '@/data/reviews';
import { isoDate, reviewServices, serviceOf } from '@/data/review-services';
import { SITE } from '@/data/site';
import { ReviewsExplorer } from '@/components/ReviewsExplorer';
import { buttonClasses } from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'Customer Reviews',
  description: 'Read Google reviews from Everett, WA homeowners about Danika Plumbing & Electric, filtered by service: water heaters, sewer and drains, plumbing repairs and electrical.',
  alternates: { canonical: '/reviews' },
};

/** Newest first. Order only: no review is changed, added or removed. */
const sorted = [...reviews].sort((a, b) => isoDate(b.date).localeCompare(isoDate(a.date)));

/** Rating and review count come from SITE.rating (the figures published on danikaplumbing.com); nothing is recalculated. */
const rating = Number(SITE.rating.value);
const reviewCount = SITE.rating.label.match(/^\d+\+?/)?.[0] ?? '';

export default function ReviewsPage() {
  const byService = reviewServices
    .map((s) => ({ ...s, count: sorted.filter((r) => serviceOf(r) === s.id).length }))
    .filter((s) => s.count > 0);

  return (
    <main id="main">
      <section aria-labelledby="reviews-page-title" className="surface surface-cream bg-cream py-8 sm:py-10 lg:py-14">
        <div className="container-x">
          <nav aria-label="Breadcrumb" className="mb-5 text-sm text-fg-soft">
            <ol className="flex items-center gap-1.5">
              <li><Link href="/" className="underline-offset-4 hover:underline">Home</Link></li>
              <li aria-hidden><ChevronRight className="h-3.5 w-3.5" /></li>
              <li aria-current="page" className="font-semibold text-primary-dark">Reviews</li>
            </ol>
          </nav>

          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,.9fr)] lg:items-center lg:gap-12">
            <div>
              <p className="eyebrow">Testimonials</p>
              <h1 id="reviews-page-title" className="display text-[clamp(2.5rem,4.5vw,4.5rem)] leading-[1.02] text-primary-dark">What Everett homeowners say about Danika</h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-fg-soft sm:text-lg">
                Reviews posted by customers on Google, shown as written. Filter by service to find the kind of job you have in mind.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a href={SITE.phoneHref} className={buttonClasses('primary', 'lg', 'w-full sm:w-auto')}><Phone className="h-5 w-5" aria-hidden />Call {SITE.phone}</a>
                <a href="/#quick-request" className={buttonClasses('secondary', 'lg', 'w-full sm:w-auto')}>Request a callback <ArrowRight className="h-4 w-4" aria-hidden /></a>
              </div>
            </div>

            {/* Rating summary */}
            <aside aria-label="Rating summary" className="rounded-card border border-line bg-white p-5 shadow-card sm:p-7">
              <div className="flex items-center gap-5">
                <p className="font-heading text-[clamp(3.5rem,3rem+2vw,4.5rem)] font-extrabold leading-none text-primary tabular-nums">{SITE.rating.value}</p>
                <div>
                  {/* Partial fill so a 4.7 rating is not drawn as five full stars. */}
                  <div className="relative inline-flex" role="img" aria-label={`${SITE.rating.value} out of 5 stars`}>
                    <span className="flex gap-0.5" aria-hidden>{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-6 w-6 fill-line text-line" />)}</span>
                    <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${(rating / 5) * 100}%` }} aria-hidden>
                      <span className="flex gap-0.5">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-6 w-6 flex-none fill-primary text-primary" />)}</span>
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm font-semibold text-fg">{reviewCount ? `${reviewCount} Google reviews` : SITE.rating.label}</p>
                </div>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-fg-soft">Overall Google rating and review count as published on danikaplumbing.com.</p>

              <div className="mt-5 border-t border-line pt-5">
                <p className="font-heading text-base font-bold text-primary-dark">
                  {sorted.length} reviews shown below, all 5 stars
                </p>
                <ul className="mt-3 space-y-2" aria-label="Reviews shown below, by service">
                  {byService.map((s) => (
                    <li key={s.id} className="grid grid-cols-[minmax(0,8.5rem)_1fr_1.5rem] items-center gap-3 text-sm">
                      <span className="truncate text-fg">{s.label}</span>
                      <span className="h-2 overflow-hidden rounded-full bg-cream" aria-hidden><span className="block h-full rounded-full bg-primary" style={{ width: `${(s.count / sorted.length) * 100}%` }} /></span>
                      <span className="text-right font-semibold tabular-nums text-fg">{s.count}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section aria-labelledby="reviews-list-title" className="section bg-white">
        <div className="container-x">
          <h2 id="reviews-list-title" className="h2">Reviews from our customers</h2>
          <p className="lead">
            Wording is shown as posted, with an ellipsis (…) where a long review was trimmed. Reviewer names are shown as they appear on Google.
          </p>
          <div className="section-body">
            <ReviewsExplorer reviews={sorted} />
          </div>

          <div className="mt-8 flex flex-col items-start gap-3 rounded-card border border-line bg-cream p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <p className="max-w-2xl text-sm leading-relaxed text-fg-soft sm:text-base">
              These are the reviews currently available on this site. Had a job with us? We would be glad to hear from you.
            </p>
            <a href="/contact/" className={buttonClasses('secondary', 'md', 'w-full sm:w-auto')}>
              Contact us <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
