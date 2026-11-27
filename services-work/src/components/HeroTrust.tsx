import { BadgeCheck, ExternalLink, FileCheck2, ShieldCheck, Star, type LucideIcon } from 'lucide-react';
import { SITE } from '@/data/site';
import { trustStats } from '@/components/TrustBar';
import { StatNumber } from '@/components/CountUp';

/**
 * The six hero trust cards, one system used on every screen size:
 * years in business, Google rating, Google reviews, Licensed & insured, License verification, 1-Year warranty.
 *  - One grid, six equal columns (xl+) or three equal columns in two rows (below xl). Cards in a row always share one width and,
 *    because grid items stretch, one height. Below 360px it drops to two columns so nothing is squeezed.
 *  - Every card has the same anatomy: a fixed-height top line (the number, or the icon) then the label, centred and top-aligned,
 *    so numbers, icons and labels line up across the row. Only the license card carries a third line (its verify link).
 *  - Same dark brick glass on every card (`bg-primary-dark/60` + white hairline ring) so they read as one set and stay legible over the video.
 *  - Phones/tablets render this inside the hero's text column (`HeroTrust`); from lg the same grid runs along the bottom of the hero (`HeroTrustDesktop`).
 * Numbers come from `trustStats` (TrustBar.tsx) and SITE, never typed in here. Only the three statistics count up (see StatNumber).
 */
const card = 'flex min-w-0 flex-col items-center rounded-ui bg-primary-dark/60 px-2 py-3 text-center ring-1 ring-white/20 backdrop-blur-[6px] sm:px-3 sm:py-4';
const topLine = 'flex h-8 items-center justify-center sm:h-9';
const label = 'mt-1.5 text-balance text-[0.75rem] font-semibold leading-tight text-white sm:text-[0.8125rem]';
const iconCls = 'h-6 w-6 sm:h-7 sm:w-7';

function Credential({ Icon, children }: { Icon: LucideIcon; children: React.ReactNode }) {
  return (
    <li className={card}>
      <span className={`${topLine} text-white`}><Icon className={iconCls} strokeWidth={1.7} aria-hidden /></span>
      {children}
    </li>
  );
}

function TrustGrid() {
  return (
    <ul className="grid grid-cols-2 gap-2 min-[360px]:grid-cols-3 sm:gap-3 xl:grid-cols-6">
      {trustStats.map(({ value, label: text, star }) => (
        <li key={text} className={card}>
          <p className={`${topLine} font-heading text-[1.5rem] font-extrabold leading-none text-white sm:text-[1.75rem] lg:text-[2rem]`}>
            <StatNumber text={value} />
            {star && <Star className="ml-1 h-[0.55em] w-[0.55em] fill-current" strokeWidth={1.5} role="img" aria-label="out of 5 stars" />}
          </p>
          <p className={label}>{text}</p>
        </li>
      ))}

      <Credential Icon={ShieldCheck}>
        <p className={label}>Licensed &amp; Insured</p>
      </Credential>

      <Credential Icon={FileCheck2}>
        <p className={label}>License verification</p>
        <a
          href={SITE.licenseUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-0.5 inline-flex min-h-6 items-center gap-1 whitespace-nowrap text-[0.6875rem] font-semibold tracking-tight text-white underline underline-offset-2 sm:text-xs"
        >
          <span className="sr-only">Verify license </span>{SITE.license}<span className="sr-only"> with WA L&amp;I (opens in a new tab)</span>
          <ExternalLink className="hidden h-3 w-3 shrink-0 sm:block" aria-hidden />
        </a>
      </Credential>

      <Credential Icon={BadgeCheck}>
        <p className={label}>1-Year Warranty</p>
      </Credential>
    </ul>
  );
}

/** Phones and tablets (hidden from lg): inside the hero text column, between the buttons and the callback form. */
export function HeroTrust() {
  return (
    <div className="rise mt-4 lg:hidden" style={{ animationDelay: '.2s' }}>
      <h2 className="sr-only">Why homeowners trust Danika Plumbing &amp; Electric</h2>
      <TrustGrid />
    </div>
  );
}

/**
 * Desktop (lg+): the last row of the hero, over the same video and scrim as everything above it.
 * xl+: one row of six equal cards. lg (1024-1279px): two rows of three, so the license number never has to squeeze.
 * The bottom padding (plus the spacer in Hero.tsx) leaves the clear band that holds the video pause button.
 */
export function HeroTrustDesktop() {
  return (
    <div className="container-x rise hidden pb-12 lg:block" style={{ animationDelay: '.2s' }}>
      <h2 className="sr-only">Why homeowners trust Danika Plumbing &amp; Electric</h2>
      <TrustGrid />
    </div>
  );
}
