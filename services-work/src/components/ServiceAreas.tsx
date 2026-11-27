import { ArrowRight, Navigation } from 'lucide-react';
import { SERVICE_AREAS_PATH, kingCounty, snohomishCounty } from '@/data/areas';
import { SITE } from '@/data/site';
import { Reveal } from '@/components/ui/Reveal';
import { ButtonLink } from '@/components/ui/Button';
import { CountyList } from '@/components/CountyList';
import { ServiceMap } from '@/components/ServiceMap';

export function ServiceAreas() {
  return (
    <section id="service-areas" aria-labelledby="areas-title" className="section surface surface-cream bg-cream">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">Where the trucks go</p>
          <h2 id="areas-title" className="h2 max-w-4xl">Our Service Area: Snohomish County and King County</h2>
          <p className="lead">Our plumbers work from Everett north to Arlington, east to Monroe, and south through Lynnwood and Bothell into Seattle and the Eastside.</p>
        </Reveal>

        {/* Two balanced columns from lg: map and head office on the left, city lists on the right. The map card stretches to the height of the lists.
            Below lg everything stacks, map first, so it is visible without scrolling past the lists. */}
        <div className="section-body grid items-stretch gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-8 xl:gap-12">
          <Reveal className="flex h-full flex-col overflow-hidden rounded-card border border-line bg-white shadow-card">
            <ServiceMap title="Map showing Danika Plumbing & Electric at 11015 Airport Road, Everett, WA" src={SITE.mapEmbed} />
            <div className="flex flex-col gap-4 border-t-4 border-primary bg-white p-6 max-sm:gap-3 max-sm:p-4 sm:flex-row sm:items-center sm:justify-between">
              <address className="text-sm not-italic leading-relaxed text-fg-soft">
                <strong className="block text-base text-primary">Head office, Everett</strong>
                {SITE.address.street}, {SITE.address.city}, {SITE.address.region} {SITE.address.postal}
              </address>
              <ButtonLink href={SITE.directions} target="_blank" rel="noopener noreferrer" variant="secondary" className="max-sm:w-full">
                <Navigation className="h-4 w-4" aria-hidden /> Get directions<span className="sr-only"> (opens in a new tab)</span>
              </ButtonLink>
            </div>
          </Reveal>

          <div className="flex min-w-0 flex-col gap-6 lg:gap-8">
            <CountyList title="Snohomish County Cities We Serve" areas={snohomishCounty} span="" />
            <CountyList title="King County and Seattle Neighborhoods We Serve" areas={kingCounty} span="" />

            <div className="flex flex-col gap-5 lg:mt-auto lg:gap-6">
              <p className="rounded-field border border-line border-l-4 border-l-primary bg-white px-4 py-3 text-[0.95rem] font-medium">
                Emergency plumbing is available across the whole service area. If your town is not listed, call and ask.
              </p>
              <div><ButtonLink href={SERVICE_AREAS_PATH} variant="primary">See all 25 areas we serve <ArrowRight className="h-4 w-4" aria-hidden /></ButtonLink></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
