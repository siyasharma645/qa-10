import Image from 'next/image';
import { MapPin } from 'lucide-react';
import type { Project } from '@/data/projects';
import { getImage } from '@/lib/images';

const SIZES = '(min-width: 1024px) 560px, (min-width: 640px) 46vw, 92vw';

function Photo({ imageKey, label, priority = false }: { imageKey: NonNullable<Project['image']>; label: 'Before' | 'After'; priority?: boolean }) {
  const img = getImage(imageKey);
  return (
    <div className="relative aspect-[3/2] overflow-hidden bg-muted">
      <Image src={img.src} alt={img.alt} fill priority={priority} loading={priority ? undefined : 'lazy'} sizes={SIZES} className="img-zoom object-cover" />
      <span className="absolute left-3 top-3 rounded-btn bg-primary-dark/85 px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-white backdrop-blur-sm">{label}</span>
    </div>
  );
}

/**
 * One project card. Every card has the same structure: photo(s), type and place, title, short description.
 * When a verified before photo exists (project.before) the card shows Before and After side by side, stacked on
 * very narrow screens; otherwise it shows the finished-job photo alone, labelled "After". Nothing is generated.
 */
export function ProjectCard({ project, priority = false }: { project: Project; priority?: boolean }) {
  const { slug, title, place, type, text, image, before } = project;
  return (
    <article id={slug} aria-labelledby={`${slug}-title`} className="flex h-full scroll-mt-28 flex-col overflow-hidden rounded-card border border-line bg-white shadow-card target:border-primary target:shadow-lift">
      {before ? (
        <div className="grid grid-cols-1 gap-0.5 bg-line min-[420px]:grid-cols-2">
          <Photo imageKey={before} label="Before" priority={priority} />
          <Photo imageKey={image} label="After" priority={priority} />
        </div>
      ) : (
        <Photo imageKey={image} label="After" priority={priority} />
      )}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
          <span className="rounded-full bg-cream px-3 py-1 font-bold text-primary">{type}</span>
          <span className="inline-flex items-center gap-1 text-fg-soft"><MapPin className="h-3.5 w-3.5" aria-hidden />{place}</span>
        </div>
        <h2 id={`${slug}-title`} className="h4 mt-3 text-primary-dark">{title}</h2>
        <p className="mt-2 text-[0.9375rem] leading-relaxed text-fg-soft sm:text-base">{text}</p>
      </div>
    </article>
  );
}
