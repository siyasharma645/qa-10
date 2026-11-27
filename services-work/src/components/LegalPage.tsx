import Link from 'next/link';
import { ChevronRight, Mail, Phone } from 'lucide-react';
import { LEGAL } from '@/data/legal';
import { SITE } from '@/data/site';
import { buttonClasses } from '@/components/ui/Button';

type Kind = 'terms' | 'privacy';
const COPY: Record<Kind, { crumb: string; h1: string; intro: string; other: { href: string; label: string } }> = {
  terms: { crumb: 'Terms & Conditions', h1: 'Terms & Conditions', intro: 'The terms that apply to using this website and to contacting Danika Plumbing & Electric through it.', other: { href: '/privacy/', label: 'Privacy Policy' } },
  privacy: { crumb: 'Privacy Policy', h1: 'Privacy Policy', intro: 'How information you send to Danika Plumbing & Electric through this website is used.', other: { href: '/terms/', label: 'Terms & Conditions' } },
};

/** Shared layout for the two legal pages. Renders approved text only (src/data/legal.ts). */
export function LegalPage({ kind }: { kind: Kind }) {
  const c = COPY[kind];
  const sections = LEGAL[kind].sections;
  const approved = LEGAL.status === 'approved' && sections.length > 0;

  return (
    <main id="main">
      <section aria-labelledby="legal-title" className="surface surface-cream bg-cream py-8 sm:py-10 lg:py-14">
        <div className="container-x">
          <nav aria-label="Breadcrumb" className="mb-5 text-sm text-fg-soft">
            <ol className="flex items-center gap-1.5">
              <li><Link href="/" className="underline-offset-4 hover:underline">Home</Link></li>
              <li aria-hidden><ChevronRight className="h-3.5 w-3.5" /></li>
              <li aria-current="page" className="font-semibold text-primary-dark">{c.crumb}</li>
            </ol>
          </nav>
          <h1 id="legal-title" className="display text-[clamp(2.25rem,4vw,3.75rem)] leading-[1.02] text-primary-dark">{c.h1}</h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-fg-soft sm:text-lg">{c.intro}</p>
          {approved && LEGAL.updated && <p className="mt-3 text-sm text-fg-soft">Last updated {LEGAL.updated}</p>}
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-x">
          <div className="max-w-3xl space-y-10">
            {approved ? (
              sections.map((s) => (
                <section key={s.heading} aria-labelledby={`h-${s.heading}`}>
                  <h2 id={`h-${s.heading}`} className="h4 text-primary-dark">{s.heading}</h2>
                  <div className="mt-3 space-y-3 leading-relaxed text-fg-soft">{s.paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
                </section>
              ))
            ) : (
              <>
                <div role="note" className="rounded-card border border-line border-l-4 border-l-primary bg-cream p-5 sm:p-6">
                  <p className="font-heading text-lg font-bold text-primary-dark">The full {c.crumb} for this website is being finalized.</p>
                  <p className="mt-2 leading-relaxed text-fg-soft">Until it is published here, please call or email the office with any question about {kind === 'terms' ? 'our terms' : 'how your information is handled'}.</p>
                </div>

                <section aria-labelledby="consent-title">
                  <h2 id="consent-title" className="h4 text-primary-dark">Contacting you after you submit a form</h2>
                  <div className="mt-3 space-y-3 leading-relaxed text-fg-soft">{LEGAL.consentNotice.map((p) => <p key={p}>{p}</p>)}</div>
                </section>

                {kind === 'privacy' && (
                  <section aria-labelledby="fields-title">
                    <h2 id="fields-title" className="h4 text-primary-dark">What our contact forms ask for</h2>
                    <p className="mt-3 leading-relaxed text-fg-soft">When you use a form on this website you send us:</p>
                    <ul className="mt-3 list-disc space-y-1.5 pl-5 leading-relaxed text-fg-soft marker:text-primary">{LEGAL.formFields.map((f) => <li key={f}>{f}</li>)}</ul>
                  </section>
                )}

                <section aria-labelledby="questions-title">
                  <h2 id="questions-title" className="h4 text-primary-dark">Questions</h2>
                  <p className="mt-3 leading-relaxed text-fg-soft">{SITE.name}, {SITE.address.street}, {SITE.address.city}, {SITE.address.region} {SITE.address.postal}.</p>
                  <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                    <a href={SITE.phoneHref} className={buttonClasses('primary', 'md', 'w-full sm:w-auto')}><Phone className="h-4 w-4" aria-hidden />Call {SITE.phone}</a>
                    <a href={`mailto:${SITE.email}`} className={buttonClasses('secondary', 'md', 'w-full sm:w-auto')}><Mail className="h-4 w-4" aria-hidden />{SITE.email}</a>
                  </div>
                </section>
              </>
            )}
          </div>
          <p className="mt-10 text-sm"><Link href={c.other.href} className="font-semibold text-primary underline underline-offset-4">{c.other.label}</Link></p>
        </div>
      </section>
    </main>
  );
}
