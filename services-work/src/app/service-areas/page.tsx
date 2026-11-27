import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ChevronRight, Mail, MapPin, Navigation, Phone } from 'lucide-react';
import { counties } from '@/data/areas';
import { SITE } from '@/data/site';
import { ServiceMap } from '@/components/ServiceMap';
import { Reveal } from '@/components/ui/Reveal';
import { buttonClasses } from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'Service Areas',
  description: 'Danika Plumbing & Electric serves 25 cities and neighborhoods across Snohomish County, King County and Seattle from our head office at 11015 Airport Road, Everett, WA.',
  alternates: { canonical: '/service-areas' },
};

const total = counties.reduce((n, c) => n + c.areas.length, 0);

export default function ServiceAreasPage() {
  return (
    <main id="main">
      <section aria-labelledby="areas-page-title" className="surface surface-cream bg-cream py-8 sm:py-10 lg:py-14">
        <div className="container-x">
          <nav aria-label="Breadcrumb" className="mb-5 text-sm text-fg-soft">
            <ol className="flex items-center gap-1.5">
              <li><Link href="/" className="underline-offset-4 hover:underline">Home</Link></li>
              <li aria-hidden><ChevronRight className="h-3.5 w-3.5" /></li>
              <li aria-current="page" className="font-semibold text-primary-dark">Service Areas</li>
            </ol>
          </nav>

          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,.9fr)] lg:items-center lg:gap-12">
            <div>
              <p className="eyebrow">Where the trucks go</p>
              <h1 id="areas-page-title" className="display text-[clamp(2.5rem,4.5vw,4.5rem)] leading-[1.02] text-primary-dark">Our service area: Snohomish County and King County</h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-fg-soft sm:text-lg">
                Our plumbers work from Everett north to Arlington, east to Monroe, and south through Lynnwood and Bothell into Seattle and the Eastside.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a href={SITE.phoneHref} className={buttonClasses('primary', 'lg', 'w-full sm:w-auto')}><Phone className="h-5 w-5" aria-hidden />Call {SITE.phone}</a>
                <a href="#map" className={buttonClasses('secondary', 'lg', 'w-full sm:w-auto')}>View the map <ArrowRight className="h-4 w-4" aria-hidden /></a>
              </div>
            </div>

            <aside aria-label="Jump to a county" className="rounded-card border border-line bg-white p-5 shadow-card sm:p-7">
              <p className="font-heading text-base font-bold text-primary-dark">{total} cities and neighborhoods</p>
              <ul className="mt-3 divide-y divide-line">
                {counties.map((c) => (
                  <li key={c.id}>
                    <a href={`#${c.id}`} className="group flex min-h-[56px] items-center justify-between gap-3 py-2.5">
                      <span>
                        <span className="block font-semibold text-fg decoration-primary decoration-2 underline-offset-4 group-hover:text-primary group-hover:underline">{c.short}</span>
                        <span className="block text-sm text-fg-soft">{c.areas.length} {c.id === 'king-county' ? 'areas' : 'cities'}</span>
                      </span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-primary" aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </section>

      <section id="map" aria-labelledby="map-title" className="section scroll-mt-24 bg-white">
        <div className="container-x">
          <Reveal>
            <h2 id="map-title" className="h2">Service area map and head office</h2>
            <p className="lead">The map shows our head office in Everett, where our crews work from.</p>
          </Reveal>
          <div className="section-body grid items-stretch gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-8">
            <Reveal className="flex h-full flex-col overflow-hidden rounded-card border border-line bg-white shadow-card">
              <ServiceMap title="Map showing Danika Plumbing & Electric at 11015 Airport Road, Everett, WA" src={SITE.mapEmbed} />
            </Reveal>
            <Reveal>
              <address className="flex h-full flex-col gap-4 rounded-card border border-line border-t-4 border-t-primary bg-cream p-6 not-italic shadow-card sm:p-7">
                <p className="font-heading text-xl font-bold text-primary">Head office, Everett</p>
                <p className="flex gap-2.5 leading-relaxed"><MapPin className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden /><span>{SITE.name}<br />{SITE.address.street}<br />{SITE.address.city}, {SITE.address.region} {SITE.address.postal}</span></p>
                <p><a href={SITE.phoneHref} className="inline-flex min-h-[44px] items-center gap-2.5 font-semibold hover:text-primary"><Phone className="h-4 w-4 text-primary" aria-hidden />{SITE.phone}</a></p>
                <p><a href={`mailto:${SITE.email}`} className="inline-flex min-h-[44px] items-center gap-2.5 break-all hover:text-primary"><Mail className="h-4 w-4 shrink-0 text-primary" aria-hidden />{SITE.email}</a></p>
                <a href={SITE.directions} target="_blank" rel="noopener noreferrer" className={buttonClasses('secondary', 'md', 'mt-auto w-full')}>
                  <Navigation className="h-4 w-4" aria-hidden /> Get directions<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </address>
            </Reveal>
          </div>
        </div>
      </section>

      <section aria-labelledby="cities-title" className="section surface surface-cream bg-cream">
        <div className="container-x">
          <Reveal>
            <h2 id="cities-title" className="h2">All {total} areas we serve</h2>
            <p className="lead">Emergency plumbing is available across the whole service area. If your town is not listed, call and ask.</p>
          </Reveal>

          <div className="section-body space-y-10 lg:space-y-12">
            {counties.map((c) => (
              <div key={c.id} id={c.id} className="scroll-mt-28">
                <h3 className="border-b-2 border-primary pb-2 font-heading text-xl font-bold text-primary max-sm:text-lg">
                  {c.title} <span className="font-semibold text-fg-soft">({c.areas.length})</span>
                </h3>
                <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 lg:gap-4">
                  {c.areas.map((a) => {
                    const home = a.name === 'Everett';
                    return (
                      <li key={a.slug} id={a.slug} className="scroll-mt-28 rounded-card border border-line bg-white px-4 py-3 shadow-card target:border-primary target:shadow-lift">
                        <span className={`flex min-h-[2.75rem] flex-col justify-center text-base leading-snug ${home ? 'font-heading font-extrabold text-primary' : 'font-semibold'}`}>
                          <span className="inline-flex items-center gap-1.5">{home && <MapPin className="h-4 w-4 shrink-0" aria-hidden />}{a.name}</span>
                          {home && <span className="mt-1 w-fit rounded bg-primary px-1.5 py-0.5 text-[0.6875rem] font-bold leading-none text-white">Home base</span>}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col gap-4 rounded-card border border-line border-l-4 border-l-primary bg-white p-5 shadow-card sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <p className="max-w-2xl font-medium">Not sure we cover your address? Call the office and we will tell you.</p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a href={SITE.phoneHref} className={buttonClasses('primary', 'md', 'w-full sm:w-auto')}><Phone className="h-4 w-4" aria-hidden />Call {SITE.phone}</a>
              <Link href="/projects/" className={buttonClasses('secondary', 'md', 'w-full sm:w-auto')}>See recent projects <ArrowRight className="h-4 w-4" aria-hidden /></Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
