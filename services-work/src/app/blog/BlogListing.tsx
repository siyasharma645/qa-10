'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

import { ArrowRight, Droplets, Flame, Gauge, Search, ShieldCheck, SlidersHorizontal, Waves, Wrench } from 'lucide-react';
import { blogCategories, blogPosts, type BlogPost } from '@/data/blog-posts';
import { getImage, type ImageKey } from '@/lib/images';
import { blogImageSpecs } from '@/data/blog-images';

/** Resolves a post's topic-matched photo (see data/blog-images.ts for sizes, crops and alt text). */
function postImage(post: BlogPost): { src: string; alt: string; illustrative: boolean; position: string } | null {
  if (!post.image) return null;
  const spec = blogImageSpecs[post.image];
  if (spec?.src) return { src: spec.src, alt: spec.alt, illustrative: spec.illustrative, position: spec.position };
  const img = getImage(post.image as ImageKey); // real Danika photo, loaded from the original site
  return { src: img.src, alt: img.alt.startsWith('Danika') ? img.alt : `Danika project photo: ${img.alt}`, illustrative: img.isIllustrative, position: spec?.position ?? '50% 50%' };
}

const CATEGORY_ICON = { 'Drain & Sewer': Waves, 'Fixtures & Toilets': Wrench, 'Water Heaters': Flame, 'Pipe & Leak Problems': Droplets, 'Sump Pumps': Gauge, 'Home Safety': ShieldCheck } as const;

/**
 * Full article pages are not part of this site yet (the old site's article URLs must not be linked), so every card leads to the
 * matching on-site service page instead. Keyword rules on the slug win; otherwise the category decides. Replace this with
 * `/blog/${post.slug}/` once article pages exist.
 */
const SLUG_SERVICE: [string, string][] = [
  ['frozen', '/frozen-pipe-repair/'], ['gas-leak', '/gas-line-plumbing/'], ['french-drain', '/french-drains/'], ['repiping', '/repiping/'],
  ['main-water-line', '/water-line-repair/'], ['hydro-jetting', '/hydro-jetting/'], ['sewer-smell', '/sewer-repair/'], ['garbage-disposal', '/garbage-disposal/'],
  ['faucet', '/faucet-repair/'], ['toilet', '/toilet-repair/'], ['bathtub', '/faucet-repair/'],
];
const CATEGORY_SERVICE: Record<string, string> = {
  'Drain & Sewer': '/drain-cleaning/', 'Fixtures & Toilets': '/faucet-repair/', 'Water Heaters': '/water-heater-service/',
  'Pipe & Leak Problems': '/leak-detection/', 'Sump Pumps': '/sump-pump/', 'Home Safety': '/plumbing-services/',
};
const relatedService = (post: BlogPost) => SLUG_SERVICE.find(([key]) => post.slug.includes(key))?.[1] ?? CATEGORY_SERVICE[post.category] ?? '/plumbing-services/';

/** One image slot for the card, using the card's existing image box. With no suitable photo it is a plain branded tile, never an unrelated picture. */
function CardImage({ post }: { post: BlogPost }) {
  const img = postImage(post);
  const Icon = CATEGORY_ICON[post.category as keyof typeof CATEGORY_ICON] ?? Droplets;
  return img ? (
    <>
      <Image src={img.src} alt={img.alt} fill quality={85} style={{ objectPosition: img.position }} className="object-cover transition duration-500 group-hover:scale-[1.04]" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
      {img.illustrative && <span className="absolute bottom-3 left-3 rounded-full bg-primary-dark/80 px-2.5 py-1 text-[10px] font-semibold text-white">Illustrative image · not a Danika project</span>}
    </>
  ) : (
    <span className="blueprint absolute inset-0 grid place-items-center bg-primary-dark" aria-hidden><Icon className="h-14 w-14 text-white/80" strokeWidth={1.25} /></span>
  );
}

export default function BlogListing() {
  const [category, setCategory] = useState('All Articles');
  const [query, setQuery] = useState('');
  const [shown, setShown] = useState(12);
  const filtered = useMemo(() => blogPosts.filter((post) => {
    const categoryMatch = category === 'All Articles' || post.category === category;
    const searchMatch = `${post.title} ${post.excerpt} ${post.category}`.toLowerCase().includes(query.toLowerCase().trim());
    return categoryMatch && searchMatch;
  }), [category, query]);
  const featured = blogPosts[0];
  // The featured article has no photo of its own yet, so the banner borrows an existing pipe-work visual (banner only; the article card is untouched).
  const featuredImg = postImage(featured) ?? postImage({ ...featured, image: 'pipeRepair' });
  const featuredHref = relatedService(featured);

  return (
    <>
      <section className="container-x pb-10 pt-9 sm:pb-14 sm:pt-12">
        <div className="grid overflow-hidden rounded-[1.6rem] bg-primary-dark text-white md:grid-cols-[1.08fr_.92fr]">
          <div className="flex flex-col justify-center p-6 sm:p-9 lg:p-12">
            <p className="mb-3 text-xs font-bold uppercase tracking-[.16em] text-white/65">Danika home guides</p>
            <h2 className="display max-w-2xl text-3xl leading-[1.08] text-white sm:text-4xl lg:text-5xl">Good answers for the things that go wrong at home.</h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">Clear, practical plumbing advice from the questions homeowners ask us every day, with local knowledge from Everett and the surrounding communities.</p>
            <a href="#articles" className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-primary-dark transition hover:bg-cream">Explore articles <ArrowRight className="h-4 w-4" /></a>
          </div>
          <Link href={featuredHref} className="group relative min-h-[300px] sm:min-h-[360px] md:min-h-[420px]" aria-label={`Featured guide: ${featured.title}. See the related service.`}>
            {featuredImg ? <Image src={featuredImg.src} alt={featuredImg.alt} fill priority quality={85} style={{ objectPosition: featuredImg.position }} className="object-cover transition duration-700 group-hover:scale-[1.03]" sizes="(max-width: 768px) 100vw, 45vw" /> : <span className="blueprint absolute inset-0 bg-primary-dark" aria-hidden />}
            {featuredImg?.illustrative && <span className="absolute right-4 top-4 rounded-full bg-primary-dark/80 px-2.5 py-1 text-[10px] font-semibold text-white">Illustrative image · not a Danika project</span>}
            <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/95 via-primary-dark/35 to-primary-dark/5" />
            <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-8">
              <span className="rounded-full border border-white/30 bg-black/20 px-3 py-1 text-xs font-semibold text-white">Featured guide</span>
              <h3 className="display mt-3 max-w-xl text-2xl leading-tight text-white sm:text-3xl">{featured.title}</h3>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-white">See related service <ArrowRight className="h-4 w-4" /></span>
            </div>
          </Link>
        </div>
      </section>

      <section id="articles" className="container-x pb-16 sm:pb-20">
        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div><p className="text-xs font-bold uppercase tracking-[.14em] text-primary">Browse the library</p><h2 className="display mt-2 text-3xl text-fg sm:text-4xl">Tips, answers & how-to guides</h2></div>
          <div className="relative w-full md:max-w-xs"><Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-fg-soft"/><input value={query} onChange={(e) => { setQuery(e.target.value); setShown(12); }} placeholder="Search plumbing topics" className="w-full rounded-xl border border-line bg-white py-3 pl-10 pr-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10" aria-label="Search blog articles"/></div>
        </div>
        <div className="mb-8 flex gap-2 overflow-x-auto pb-2" aria-label="Filter articles by category">
          {blogCategories.map((item) => <button key={item} onClick={() => { setCategory(item); setShown(12); }} className={`shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition ${category === item ? 'border-primary bg-primary text-white' : 'border-line bg-white text-fg hover:border-primary/50 hover:text-primary'}`} aria-pressed={category === item}>{item}</button>)}
        </div>
        <div className="mb-4 flex items-center justify-between text-sm text-fg-soft"><span>{filtered.length} {filtered.length === 1 ? 'article' : 'articles'}</span><span className="inline-flex items-center gap-1.5"><SlidersHorizontal className="h-4 w-4"/> Showing {Math.min(shown, filtered.length)}</span></div>
        {filtered.length === 0 ? <div className="rounded-2xl border border-line bg-cream p-8 text-center"><h3 className="display text-2xl">No matching guides found</h3><p className="mt-2 text-sm text-fg-soft">Try a different search or category.</p><button onClick={() => { setQuery(''); setCategory('All Articles'); }} className="mt-4 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white">Clear filters</button></div> :
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.slice(0, shown).map((post, index) => <article key={post.slug} className="group overflow-hidden rounded-2xl border border-line bg-white motion-lift hover:shadow-[0_18px_42px_rgba(35,25,20,.08)]">
              <Link href={relatedService(post)} tabIndex={-1} aria-hidden className="relative block aspect-[3/2] overflow-hidden bg-cream"><CardImage post={post} /><span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-primary-dark">{post.category}</span></Link>
              <div className="flex min-h-[225px] flex-col p-5"><h3 className="display text-xl leading-snug text-fg"><Link href={relatedService(post)} className="underline-offset-4 group-hover:text-primary group-hover:underline">{post.title}</Link></h3><p className="mt-3 line-clamp-3 text-sm leading-relaxed text-fg-soft">{post.excerpt}</p><Link href={relatedService(post)} className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-bold text-primary">See related service <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1"/></Link></div>
            </article>)}
          </div>}
        {filtered.length > shown && <div className="mt-9 flex justify-center"><button onClick={() => setShown((n) => n + 12)} className="rounded-full border border-primary px-6 py-3 text-sm font-bold text-primary transition hover:bg-primary hover:text-white">Load more articles <span className="ml-1">({filtered.length - shown} remaining)</span></button></div>}
      </section>
    </>
  );
}
