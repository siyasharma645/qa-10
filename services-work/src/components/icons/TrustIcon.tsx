import type { ReactNode, SVGProps } from 'react';
import { cn } from '@/lib/utils';

/**
 * Danika "Why Danika" icon family.
 *
 * One construction for all four, so they read as a single commissioned set:
 *  - 24×24 grid, one 1.5 stroke, round caps and joins (same grid and weight as the service icons);
 *  - every shape is outlined in brand red (#8F3328, set in CSS as `.trust-icon { stroke }`);
 *  - exactly one element per icon is filled with the gold of the logo's spark (#E9BF15, `--c-gold`), and that
 *    element is the one that carries the card's message. It keeps its red outline, so it stays legible on the
 *    pale tile and on the white tile of the accent card;
 *  - classes: `.i-gold` = gold fill, `.i-accent` = the part that moves on hover, `.i-check` = the check that redraws.
 * Colours live in globals.css; nothing here hard-codes a hex value.
 */
export type TrustIconName = 'local' | 'honest' | 'one-company' | 'warranty';

const ART: Record<TrustIconName, ReactNode> = {
  // Local to Everett: a home with a gold location pin set inside it.
  local: (
    <>
      <path d="M3 11 12 3l9 8M5 9.5V21h14V9.5" />
      <g className="i-accent">
        <path className="i-gold" d="M12 18.6c-2.3-2.2-3.4-3.8-3.4-5.5a3.4 3.4 0 0 1 6.8 0c0 1.7-1.1 3.3-3.4 5.5Z" />
        <circle className="i-dot" cx="12" cy="13.1" r="1.1" />
      </g>
    </>
  ),
  // Honest recommendations: a written estimate with a gold "checked" seal.
  honest: (
    <>
      <path d="M6 2.5h8.5L19 7v14.5H6ZM14.5 2.5V7H19M9 8.8h5M9 10.8h3" />
      <g className="i-accent">
        <circle className="i-gold" cx="12.5" cy="16.2" r="3.4" />
        <path d="m10.9 16.3 1.3 1.3 2.4-2.7" />
      </g>
    </>
  ),
  // Plumbing & electrical in-house: a water drop beside the gold spark (the bolt from the logo).
  'one-company': (
    <>
      <path d="M7.5 3C4.9 6.3 3 8.7 3 11.7a4.5 4.5 0 0 0 9 0C12 8.7 10.1 6.3 7.5 3Z" />
      <path className="i-gold i-accent" d="M18.4 8.5 12.7 16.2h3.6L15 22l6.4-8h-3.8Z" />
    </>
  ),
  // 1-year warranty: the logo's shield, filled gold, with a check that redraws on hover.
  warranty: (
    <>
      <path className="i-gold i-body" d="m12 3.4-6.75 2.7v5.5c0 4.1 2.8 7.4 6.75 9 3.95-1.6 6.75-4.9 6.75-9V6.1Z" />
      <path className="i-check" pathLength={1} d="m8.5 12 2.5 2.5 4.5-5" />
    </>
  ),
};

type Props = Omit<SVGProps<SVGSVGElement>, 'name' | 'children'> & { name: TrustIconName; size?: number };

/** Decorative: each point has a visible heading, so the icon is hidden from assistive tech. */
export function TrustIcon({ name, size = 32, className, ...rest }: Props) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden focusable="false" className={cn('trust-icon', className)} data-icon={name} {...rest}>
      {ART[name]}
    </svg>
  );
}
