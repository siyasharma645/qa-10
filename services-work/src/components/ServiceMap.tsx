/**
 * The service-area map: the site's existing Google Maps embed (SITE.mapEmbed), rendered straight away. There is no
 * click-to-load step and no placeholder. The iframe uses the browser's native lazy loading, so it still costs nothing
 * until the visitor scrolls near it, and it needs no API key.
 *
 * The box fills whatever height its parent gives it (the two-column layout stretches it to match the city lists)
 * and never drops below a usable minimum.
 *
 * Coverage shading is intentionally NOT drawn here: no verified boundary for Danika's coverage exists yet (see the
 * hand-off notes). When one is supplied it needs a map that can render a polygon; a plain Google embed cannot.
 */
export function ServiceMap({ src, title }: { src: string; title: string }) {
  return (
    <div className="relative min-h-[18rem] w-full flex-1 bg-cream sm:min-h-[24rem]">
      <iframe
        title={title}
        src={src}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="absolute inset-0 h-full w-full border-0"
        allowFullScreen
      />
    </div>
  );
}
