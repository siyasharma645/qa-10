import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ChevronRight, ExternalLink, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { SITE } from '@/data/site';
import { LOGO } from '@/lib/brand';
import { getImage } from '@/lib/images';
import { Reveal } from '@/components/ui/Reveal';
import { buttonClasses } from '@/components/ui/Button';
import { TrustIcon, type TrustIconName } from '@/components/icons/TrustIcon';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Danika Plumbing & Electric is a locally grown plumbing and electrical company in Everett, WA, established in 2009 and taken over by Frank Gaborik in 2016. Washington L&I licensed, bonded & insured.',
  alternates: { canonical: '/about' },
};

/**
 * Every statement on this page restates something already published on this site (the homepage About section,
 * "Why Danika", the footer and SITE data). No history, headcount, credentials or staff details have been added.
 */
const milestones = [
  { when: String(SITE.founded), title: 'Danika Plumbing & Electric is established', text: 'A locally grown company based in Everett, Washington.' },
  { when: '2016', title: 'Frank Gaborik takes over', text: 'The company changes hands and continues as an Everett business.' },
  { when: 'Today', title: 'Plumbing and electrical under one roof', text: 'A full range of plumbing and electrical services, with emergency plumbing on call 24 hours a day.' },
];

const team: { title: string; text: string; href?: string; cta?: string }[] = [
  { title: 'Plumbing technicians', text: 'Local, licensed technicians for drains, sewer lines, water heaters, leaks and repairs, with emergency plumbing on call 24 hours a day.', href: '/plumbing-services/', cta: 'View plumbing services' },
  { title: 'Electrical technicians', text: 'Local, licensed technicians for electrical repairs, panel upgrades, EV chargers, lighting and safety inspections.', href: '/electrical-services/', cta: 'View electrical services' },
  { title: 'One call, one dispatcher, one invoice', text: 'Both trades are handled in-house, so a single call covers plumbing and electrical.' },
];

const values: { icon: TrustIconName; title: string; text: string }[] = [
  { icon: 'honest', title: 'Integrity', text: 'We explain what we find and your options, with no scripted upsell. If a cheaper repair will hold, you will hear it first.' },
  { icon: 'one-company', title: 'Professionalism', text: 'Plumbing and electrical in-house: one call, one dispatcher, one invoice.' },
  { icon: 'warranty', title: 'Quality', text: 'Parts and labor are covered for a year. We stand behind our work and the products we install.' },
  { icon: 'local', title: 'Local to Everett', text: `Our shop is at ${SITE.address.street}, not a regional dispatch center. We serve homes across Snohomish and King County.` },
];

export default function AboutPage() {
  const van = getImage('van');

  return (
    <main id="main">
      {/* Hero */}
      <section aria-labelledby="about-page-title" className="on-red surface surface-red bg-primary text-white">
        <div className="container-x py-8 sm:py-10 lg:py-14">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-white/85">
            <ol className="flex items-center gap-1.5">
              <li><Link href="/" className="underline-offset-4 hover:underline">Home</Link></li>
              <li aria-hidden><ChevronRight className="h-3.5 w-3.5" /></li>
              <li aria-current="page" className="font-semibold text-white">About</li>
            </ol>
          </nav>
          <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-12">
            <Reveal>
              <p className="eyebrow !text-cream before:!bg-white">About the company</p>
              <h1 id="about-page-title" className="display max-w-3xl text-[clamp(2.5rem,4.5vw,4.5rem)] leading-[1.02] text-white">Locally Grown in Everett, Washington</h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
                Danika Plumbing &amp; Electric is a locally grown company based in Everett. We offer a full range of plumbing and electrical services, with emergency plumbing on call 24 hours a day.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a href={SITE.phoneHref} className={buttonClasses('light', 'lg', 'w-full sm:w-auto')}><Phone className="h-5 w-5" aria-hidden />Call {SITE.phone}</a>
                <Link href="/reviews/" className={buttonClasses('outline-white', 'lg', 'w-full sm:w-auto')}>Read customer reviews <ArrowRight className="h-4 w-4" aria-hidden /></Link>
              </div>
            </Reveal>
            <Reveal index={1} className="flex justify-center">
              <Image src={LOGO.full.src} alt={LOGO.full.alt} width={LOGO.full.width} height={LOGO.full.height} priority sizes="(min-width: 1024px) 40vw, 70vw" className="h-auto w-full max-w-[16rem] sm:max-w-[20rem] lg:max-w-[26rem]" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Company story */}
      <section id="story" aria-labelledby="story-title" className="section bg-white">
        <div className="container-x grid gap-8 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:items-start lg:gap-12">
          <Reveal>
            <p className="eyebrow">Our story</p>
            <h2 id="story-title" className="h2">Established in {SITE.founded}, taken over by Frank Gaborik in 2016</h2>
            <p className="lead !max-w-xl">
              Danika Plumbing &amp; Electric is a locally grown company based in Everett, Washington. We serve homes across Snohomish and King County, from our shop at {SITE.address.street}.
            </p>
            <ol className="mt-7 space-y-5 border-l-2 border-line pl-6">
              {milestones.map((m) => (
                <li key={m.when} className="relative">
                  <span aria-hidden className="absolute -left-[1.9rem] top-1.5 h-3 w-3 rounded-full border-2 border-primary bg-white" />
                  <p className="font-heading text-sm font-bold uppercase tracking-wider text-primary">{m.when}</p>
                  <h3 className="mt-0.5 font-heading text-lg font-bold leading-snug text-primary-dark">{m.title}</h3>
                  <p className="mt-1 text-[0.9375rem] leading-relaxed text-fg-soft">{m.text}</p>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal index={1}>
            <figure className="overflow-hidden rounded-card border border-line bg-cream shadow-card">
              <div className="relative aspect-[4/3] bg-primary-dark">
                <Image src={van.src} alt={van.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
              </div>
              <figcaption className="flex items-center gap-2 px-4 py-3 text-sm font-semibold text-primary-dark">
                <MapPin className="h-4 w-4 flex-none text-primary" aria-hidden />
                Our Everett service van
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* Owner */}
      <section id="owner" aria-labelledby="owner-title" className="section surface surface-cream bg-cream">
        <div className="container-x">
          <Reveal className="grid items-center gap-6 rounded-card border border-line bg-white p-6 shadow-card sm:grid-cols-[auto_1fr] sm:gap-8 sm:p-8">
            <div className="grid h-28 w-24 place-items-center justify-self-start rounded-lg bg-primary p-3 sm:h-36 sm:w-28">
              <Image src="/brand/logo-shield.png" alt="" width={420} height={590} className="h-full w-auto object-contain" />
            </div>
            <div>
              <p className="eyebrow">Owner</p>
              <h2 id="owner-title" className="h2">Frank Gaborik</h2>
              <p className="lead !max-w-2xl">
                Frank Gaborik is the owner of Danika Plumbing &amp; Electric. He took over the company in 2016, when it was already a locally grown Everett business established in {SITE.founded}.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Team */}
      <section id="team" aria-labelledby="team-title" className="section bg-white">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">Our team</p>
            <h2 id="team-title" className="h2">Local, licensed technicians in plumbing and electrical</h2>
            <p className="lead">They tell you what you actually need, and both trades work under one roof.</p>
          </Reveal>
          <ul className="section-body grid gap-4 md:grid-cols-3 lg:gap-5">
            {team.map((t, i) => (
              <Reveal as="li" index={i} key={t.title} className="flex">
                <div className="flex w-full flex-col rounded-card border border-line bg-cream p-5 sm:p-6">
                  <h3 className="font-heading text-xl font-bold leading-tight text-primary-dark">{t.title}</h3>
                  <p className="mt-2 flex-1 text-[0.9375rem] leading-relaxed text-fg-soft">{t.text}</p>
                  {t.href && (
                    <Link href={t.href} className="mt-4 inline-flex min-h-11 items-center gap-1.5 font-bold text-primary underline-offset-4 hover:underline">
                      {t.cta} <ArrowRight className="h-4 w-4" aria-hidden />
                    </Link>
                  )}
                </div>
              </Reveal>
            ))}
          </ul>
          <p className="mt-6 text-sm text-fg-soft sm:text-base">
            Several customers mention their technician by name in their Google reviews.{' '}
            <Link href="/reviews/" className="font-bold text-primary underline underline-offset-4">Read the reviews</Link>
          </p>
        </div>
      </section>

      {/* License */}
      <section id="license" aria-labelledby="license-title" className="section on-red surface surface-dark bg-primary-dark text-white">
        <div className="container-x grid items-center gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-12">
          <Reveal>
            <p className="eyebrow !text-cream before:!bg-white">License information</p>
            <h2 id="license-title" className="h2 !text-white">Check us, then check anyone else.</h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-white/90 sm:text-[1.0625rem]">
              Danika Plumbing &amp; Electric is a Washington State L&amp;I licensed contractor, bonded &amp; insured. You can look up the license yourself on the L&amp;I website.
            </p>
          </Reveal>
          <Reveal index={1}>
            <div className="rounded-card border border-white/25 bg-white/10 p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-7 w-7 flex-none text-white" aria-hidden />
                <p className="font-heading text-sm font-bold uppercase tracking-wider text-cream">WA L&amp;I contractor license</p>
              </div>
              <p className="mt-3 font-heading text-[clamp(1.75rem,1.3rem+1.6vw,2.5rem)] font-extrabold leading-none tracking-wide text-white">{SITE.license}</p>
              <p className="mt-2 text-sm text-white/85">Bonded &amp; insured</p>
              <a href={SITE.licenseUrl} target="_blank" rel="noopener noreferrer" className={buttonClasses('light', 'md', 'mt-5 w-full sm:w-auto')}>
                Verify on L&amp;I <ExternalLink className="h-4 w-4" aria-hidden /><span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section id="values" aria-labelledby="values-title" className="section surface surface-cream bg-cream">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">Company values</p>
            <h2 id="values-title" className="h2">Integrity, professionalism and quality</h2>
            <p className="lead">{SITE.tagline}.</p>
          </Reveal>
          <ul className="section-body grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {values.map((v, i) => (
              <Reveal as="li" index={i} key={v.title} className="flex">
                <div className="trust-item flex w-full flex-col gap-3 rounded-card border border-line bg-white p-5 shadow-card">
                  <span className="grid h-12 w-12 place-items-center rounded-lg bg-primary/[.08] ring-1 ring-primary/10">
                    <TrustIcon name={v.icon} className="h-7 w-7" />
                  </span>
                  <h3 className="font-heading text-xl font-bold leading-tight text-primary-dark">{v.title}</h3>
                  <p className="text-[0.9375rem] leading-relaxed text-fg-soft">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Closing CTA */}
      <section aria-labelledby="about-cta-title" className="section on-red surface surface-red bg-primary text-white">
        <div className="container-x flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
          <Reveal>
            <h2 id="about-cta-title" className="h2 !text-white">Talk to a local team</h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-white/90 sm:text-[1.0625rem]">Call us or request a callback, and tell us what is going on at your place.</p>
          </Reveal>
          <Reveal index={1} className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <a href={SITE.phoneHref} className={buttonClasses('light', 'lg', 'w-full sm:w-auto')}><Phone className="h-5 w-5" aria-hidden />Call {SITE.phone}</a>
            <a href="/#quick-request" className={buttonClasses('outline-white', 'lg', 'w-full sm:w-auto')}>Request a callback</a>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
