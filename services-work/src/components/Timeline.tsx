'use client';

import { useEffect, useRef } from 'react';
import { CalendarCheck, ClipboardCheck, FileSignature, PhoneCall, ScanSearch, type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

type Step = { title: string; text: string };

/** One icon per step, in order: call, book, diagnose, estimate, finish. */
const ICONS: LucideIcon[] = [PhoneCall, CalendarCheck, ScanSearch, FileSignature, ClipboardCheck];

/**
 * Five-step process. Phones: vertical timeline (rail on the left, node + text per row).
 * Desktop (lg+): horizontal stepper, one column per step, rail running through the node centres.
 * When the list first scrolls into view the brick-red line draws from step 1 to step 5 once (timed from the measured node positions),
 * and each step lights up as the line reaches it. Static, fully lit when motion is reduced.
 */
export function Timeline({ steps }: { steps: Step[] }) {
  const ref = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { el.classList.add('is-lit'); return; }

    /* Measure the real step positions (horizontal on desktop, vertical on phones) and turn them into timings, so the line and
       each step's light-up are driven by where the nodes actually are, not by hard-coded percentages. */
    const run = () => {
      const lis = Array.from(el.children).filter((c): c is HTMLElement => c.tagName === 'LI');
      const nodes = lis.map((li) => li.querySelector('.process-node')!.getBoundingClientRect());
      const wide = window.matchMedia('(min-width: 1024px)').matches;
      const near = (r: DOMRect) => (wide ? r.left : r.top);          // edge of the node the line meets first
      const far = (r: DOMRect) => (wide ? r.right : r.bottom);       // edge the line leaves from
      const first = nodes[0], last = nodes[nodes.length - 1];
      const from = wide ? first.left + first.width / 2 : first.top;  // desktop rail starts at node 1's centre
      const to = wide ? last.left + last.width / 2 : last.top;       // and ends at node 5's centre / top edge
      const span = Math.max(1, to - from);
      const dur = Math.min(2200, Math.max(1300, span * 1.7));        // calm pace: ~1.3-2.2s for the whole line
      const LEAD = 200;                                              // short beat after the section settles into view
      const at = (pos: number) => Math.min(dur, Math.max(0, ((pos - from) / span) * dur));
      el.style.setProperty('--rail-dur', `${dur}ms`);
      el.style.setProperty('--rail-delay', `${LEAD}ms`);
      lis.forEach((li, i) => {
        li.style.setProperty('--lit-delay', `${LEAD + at(near(nodes[i]))}ms`);
        if (i < nodes.length - 1) {                                  // phone connector: node i bottom -> node i+1 top
          const a = at(far(nodes[i])), b = at(near(nodes[i + 1]));
          li.style.setProperty('--seg-delay', `${LEAD + a}ms`);
          li.style.setProperty('--seg-dur', `${Math.max(1, b - a)}ms`);
        }
      });
      el.classList.add('is-lit');                                    // one-way: never removed, so scrolling back never replays it
    };

    if (typeof IntersectionObserver === 'undefined') { run(); return; }
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      run();
    }, { rootMargin: '0px 0px -18% 0px', threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <ol ref={ref} className="process-list relative grid gap-6 lg:grid-cols-5 lg:gap-6">
      {/* Desktop rail runs through the node centres (node is 2.75rem). On phones each row draws its own connector down to the next node. */}
      <span className="absolute left-[calc((100%-4*1.5rem)/10)] right-[calc((100%-4*1.5rem)/10)] top-[1.375rem] hidden h-px bg-line lg:block" aria-hidden />
      <span className="process-rail absolute left-[calc((100%-4*1.5rem)/10)] right-[calc((100%-4*1.5rem)/10)] top-[1.375rem] hidden h-px origin-left bg-primary lg:block" aria-hidden />

      {steps.map((s, i) => {
        const Icon = ICONS[i] ?? ClipboardCheck;
        const last = i === steps.length - 1;
        return (
          <li key={s.title} className="process-step relative flex gap-4 lg:flex-col lg:items-center lg:gap-3 lg:text-center">
            {!last && <span className="process-link absolute -bottom-6 left-[1.375rem] top-[2.75rem] w-px -translate-x-1/2 bg-primary/30 lg:hidden" aria-hidden />}
            <div className="process-body flex min-w-0 flex-1 gap-4 lg:flex-none lg:flex-col lg:items-center lg:gap-3">
            <span className={cn(
              'process-node relative z-10 grid h-11 w-11 shrink-0 place-items-center rounded-full ring-1 ring-primary/30 ring-offset-4 ring-offset-white',
              last ? 'bg-primary text-white' : 'bg-white text-primary',
            )}>
              <Icon className="process-icon h-5 w-5" strokeWidth={1.75} aria-hidden />
              <span className="absolute -right-1 -top-1 grid h-[1.125rem] w-[1.125rem] place-items-center rounded-full bg-primary-dark font-sans text-[0.625rem] font-bold leading-none text-white ring-2 ring-white" aria-hidden>{i + 1}</span>
            </span>
            <div className="min-w-0 pt-0.5 lg:px-1 lg:pt-0">
              <h3 className="font-heading text-[1.0625rem] font-bold leading-tight !text-primary-dark lg:min-h-[3.5rem] lg:text-lg lg:[text-wrap:pretty]">{s.title}</h3>
              <p className="mt-1 max-w-md text-[0.875rem] leading-snug text-fg-soft lg:mx-auto lg:mt-1.5 lg:max-w-[16rem] lg:text-[0.9375rem]">{s.text}</p>
            </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
