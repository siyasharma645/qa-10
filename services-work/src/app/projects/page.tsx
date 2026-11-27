import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ChevronRight, Phone } from 'lucide-react';
import { projects } from '@/data/projects';
import { SITE } from '@/data/site';
import { ProjectCard } from '@/components/ProjectCard';
import { Reveal } from '@/components/ui/Reveal';
import { buttonClasses } from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'Plumbing Projects',
  description: 'Real plumbing projects by Danika Plumbing & Electric in Everett, Marysville and Bothell, WA: water heater replacements, leak repairs and valve and pipe upgrades, with photos of the finished work.',
  alternates: { canonical: '/projects' },
};

export default function ProjectsPage() {
  const places = Array.from(new Set(projects.map((p) => p.place.replace(/, WA$/, ''))));
  const hasBefore = projects.some((p) => p.before);

  return (
    <main id="main">
      <section aria-labelledby="projects-page-title" className="surface surface-cream bg-cream py-8 sm:py-10 lg:py-14">
        <div className="container-x">
          <nav aria-label="Breadcrumb" className="mb-5 text-sm text-fg-soft">
            <ol className="flex items-center gap-1.5">
              <li><Link href="/" className="underline-offset-4 hover:underline">Home</Link></li>
              <li aria-hidden><ChevronRight className="h-3.5 w-3.5" /></li>
              <li aria-current="page" className="font-semibold text-primary-dark">Projects</li>
            </ol>
          </nav>

          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,.9fr)] lg:items-center lg:gap-12">
            <div>
              <p className="eyebrow">Real jobs, real photos</p>
              <h1 id="projects-page-title" className="display text-[clamp(2.5rem,4.5vw,4.5rem)] leading-[1.02] text-primary-dark">Recent plumbing projects around Snohomish County</h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-fg-soft sm:text-lg">
                Not stock photos. Each project below is a real Danika job: what the homeowner called about and how we fixed it{hasBefore ? ', with before and after photos' : ', with a photo of the finished work'}.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a href={SITE.phoneHref} className={buttonClasses('primary', 'lg', 'w-full sm:w-auto')}><Phone className="h-5 w-5" aria-hidden />Call {SITE.phone}</a>
                <a href="/#quick-request" className={buttonClasses('secondary', 'lg', 'w-full sm:w-auto')}>Request a callback <ArrowRight className="h-4 w-4" aria-hidden /></a>
              </div>
            </div>

            <aside aria-label="Projects at a glance" className="rounded-card border border-line bg-white p-5 shadow-card sm:p-7">
              <p className="font-heading text-base font-bold text-primary-dark">{projects.length} projects shown · {places.join(', ')}</p>
              <ul className="mt-3 divide-y divide-line">
                {projects.map((p) => (
                  <li key={p.slug}>
                    <a href={`#${p.slug}`} className="group flex min-h-[48px] items-center justify-between gap-3 py-2.5 text-sm">
                      <span className="min-w-0">
                        <span className="block font-semibold text-fg decoration-primary decoration-2 underline-offset-4 group-hover:text-primary group-hover:underline">{p.title}</span>
                        <span className="block text-fg-soft">{p.type} · {p.place}</span>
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

      <section aria-labelledby="gallery-title" className="section bg-white">
        <div className="container-x">
          <Reveal>
            <h2 id="gallery-title" className="h2">Project gallery</h2>
            <p className="lead">Descriptions are condensed from our own job write-ups. Photos show the finished work.</p>
          </Reveal>
          <ul className="section-body grid gap-6 sm:grid-cols-2 lg:gap-8">
            {projects.map((p, i) => (
              <Reveal as="li" index={i % 2} key={p.slug}>
                <ProjectCard project={p} priority={i < 2} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="projects-cta-title" className="section surface surface-cream bg-cream">
        <div className="container-x">
          <div className="flex flex-col gap-5 rounded-card border border-line border-l-4 border-l-primary bg-white p-6 shadow-card sm:p-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 id="projects-cta-title" className="h2">Dealing with something similar?</h2>
              <p className="lead">Tell us what is going on and we will talk you through the options. Emergency plumbing is available across our service area.</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
              <a href={SITE.phoneHref} className={buttonClasses('primary', 'lg', 'w-full sm:w-auto')}><Phone className="h-5 w-5" aria-hidden />Call {SITE.phone}</a>
              <Link href="/service-areas/" className={buttonClasses('secondary', 'lg', 'w-full sm:w-auto')}>See where we work <ArrowRight className="h-4 w-4" aria-hidden /></Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
