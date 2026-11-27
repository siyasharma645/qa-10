import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight, Clock, Mail, MapPin, Navigation, Phone } from 'lucide-react';
import { SITE } from '@/data/site';
import { QuoteForm } from '@/components/QuoteForm';
import { ServiceMap } from '@/components/ServiceMap';
import { ContactVisibility } from '@/components/ContactVisibility';
import { Reveal } from '@/components/ui/Reveal';
import { buttonClasses } from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Contact Danika Plumbing & Electric in Everett, WA. Request a quote online or call (425) 374-1557. Emergency plumbing is available 24 hours a day, 7 days a week.',
  alternates: { canonical: '/contact' },
};

const card = 'rounded-card border border-line bg-white p-5 shadow-card sm:p-6';
const label = 'font-heading text-base font-bold text-primary-dark';

export default function ContactPage() {
  const a = SITE.address;
  return (
    <main id="main">
      <section aria-labelledby="contact-title" className="surface surface-cream bg-cream py-8 sm:py-10 lg:py-14">
        <div className="container-x">
          <nav aria-label="Breadcrumb" className="mb-5 text-sm text-fg-soft">
            <ol className="flex items-center gap-1.5">
              <li><Link href="/" className="underline-offset-4 hover:underline">Home</Link></li>
              <li aria-hidden><ChevronRight className="h-3.5 w-3.5" /></li>
              <li aria-current="page" className="font-semibold text-primary-dark">Contact</li>
            </ol>
          </nav>
          <p className="eyebrow">Get a quote or ask a question</p>
          <h1 id="contact-title" className="display text-[clamp(2.25rem,4.5vw,4rem)] leading-[1.02] text-primary-dark">Contact Danika Plumbing &amp; Electric</h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-fg-soft sm:text-lg">Tell us about the job and we will reply with a written price before any work starts. For anything urgent, call us.</p>

          <div className="mt-8 grid items-start gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-10">
            <div id="contact-form" className="scroll-mt-28 rounded-card border border-line bg-white p-5 shadow-card sm:p-8">
              <ContactVisibility targetId="contact-form" />
              <h2 className="h3-compact text-primary-dark">Send us your request</h2>
              <p className="mb-6 mt-2 text-fg-soft">Fields marked * are required.</p>
              <QuoteForm type="quote" />
            </div>

            <div className="space-y-4">
              <div className={card}>
                <p className={label}>Call us</p>
                <a href={SITE.phoneHref} className="mt-2 inline-flex min-h-[44px] items-center gap-2.5 font-heading text-2xl font-extrabold text-primary hover:text-primary-dark"><Phone className="h-5 w-5" aria-hidden />{SITE.phone}</a>
                <p className="mt-1 text-sm text-fg-soft">Emergency plumbing is available around the clock.</p>
              </div>
              <div className={card}>
                <p className={label}>Email</p>
                <a href={`mailto:${SITE.email}`} className="mt-2 inline-flex min-h-[44px] items-center gap-2.5 break-all font-semibold hover:text-primary"><Mail className="h-4 w-4 shrink-0 text-primary" aria-hidden />{SITE.email}</a>
              </div>
              <div className={card}>
                <p className={label}>Business address</p>
                <address className="mt-2 flex gap-2.5 not-italic leading-relaxed"><MapPin className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden /><span>{SITE.name}<br />{a.street}<br />{a.city}, {a.region} {a.postal}</span></address>
                <a href={SITE.directions} target="_blank" rel="noopener noreferrer" className={buttonClasses('secondary', 'md', 'mt-4 w-full sm:w-auto')}><Navigation className="h-4 w-4" aria-hidden />Get directions<span className="sr-only"> (opens in a new tab)</span></a>
              </div>
              <div className={card}>
                <p className={label}>Business hours</p>
                <dl className="mt-2 flex gap-2.5 leading-relaxed">
                  <Clock className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden />
                  <div>
                    <dt className="font-semibold">{SITE.hours.emergencyService}</dt>
                    <dd className="text-fg-soft">{SITE.hours.emergency}</dd>
                    {SITE.hours.office && (<><dt className="mt-2 font-semibold">Office</dt><dd className="text-fg-soft">{SITE.hours.office}</dd></>)}
                  </div>
                </dl>
                {!SITE.hours.office && <p className="mt-3 text-sm text-fg-soft">For non-urgent questions, send the form or call and our team will get back to you.</p>}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="map" aria-labelledby="contact-map-title" className="section scroll-mt-24 bg-white">
        <div className="container-x">
          <Reveal>
            <h2 id="contact-map-title" className="h2">Find our office</h2>
            <p className="lead">{a.street}, {a.city}, {a.region} {a.postal}. See which cities we serve on our <Link href="/service-areas/" className="font-semibold text-primary underline underline-offset-4">service areas page</Link>.</p>
          </Reveal>
          <Reveal className="section-body flex overflow-hidden rounded-card border border-line shadow-card">
            <ServiceMap title="Map showing Danika Plumbing & Electric at 11015 Airport Road, Everett, WA" src={SITE.mapEmbed} />
          </Reveal>
        </div>
      </section>
    </main>
  );
}
