import { preload } from "react-dom";
import { asset, lightboxImage } from "./data";
import { type Locale, content } from "./content";

/*
 * Server-rendered markup for the page's two interactive pieces. Behaviour lives in
 * public/sites/whynot/site.js (plain JS, no framework runtime on the page).
 */

export function HeroMedia({ alt, caption }: { alt: string; caption: string }) {
  const avif = `${asset("villa-hero-poster-480.avif")} 480w, ${asset("villa-hero-poster-800.avif")} 800w`;
  const sizes = "(min-width: 640px) 384px, calc(100vw - 40px)";
  // The poster is the largest element on phones: fetch it first.
  preload(asset("villa-hero-poster-800.avif"), {
    as: "image",
    type: "image/avif",
    imageSrcSet: avif,
    imageSizes: sizes,
    fetchPriority: "high",
  });
  return (
    <figure
      className="mx-auto w-full max-w-sm lg:justify-self-end"
      data-hero-video=""
      data-webm={asset("villa-hero.webm")}
      data-mp4={asset("villa-hero.mp4")}
      data-mobile={asset("villa-hero-mobile.mp4")}
    >
      <picture>
        <source type="image/avif" srcSet={avif} sizes={sizes} />
        <source
          type="image/webp"
          srcSet={`${asset("villa-hero-poster-480.webp")} 480w, ${asset("villa-hero-poster-800.webp")} 800w`}
          sizes={sizes}
        />
        <img
          src={asset("villa-hero-poster.jpg")}
          alt={alt}
          width={800}
          height={1000}
          fetchPriority="high"
          className="aspect-[4/5] w-full rounded-2xl border border-white/15 object-cover"
        />
      </picture>
      <figcaption className="label mt-3 text-white/70">{caption}</figcaption>
    </figure>
  );
}

export function ZoomButton({
  set,
  index = 0,
  label,
  className = "",
  children,
}: {
  set: "gallery" | "book";
  index?: number;
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <button type="button" data-lightbox={set} data-index={index} className={className} aria-label={label}>
      {children}
    </button>
  );
}

export function Lightbox({ locale }: { locale: Locale }) {
  const t = content[locale];
  const data = JSON.stringify({
    gallery: t.makeovers.map((m) => lightboxImage(`makeover-${m.n}-1080`, m.alt)),
    book: [lightboxImage("look-inside-2576", t.book.spreadsAlt)],
  });
  return (
    <>
      <script id="lightbox-data" type="application/json" dangerouslySetInnerHTML={{ __html: data }} />
      <dialog
        id="lightbox"
        aria-label={t.ui.enlarged}
        className="m-auto h-full max-h-none w-full max-w-none bg-transparent p-0 backdrop:bg-ink/85"
      >
        <div className="flex h-full w-full items-center justify-center p-4" data-backdrop="">
          <picture>
            <source type="image/avif" />
            <img alt="" className="max-h-[90vh] max-w-full rounded-xl object-contain" />
          </picture>
        </div>
        <button type="button" data-close="" className="btn-light absolute top-4 right-4" aria-label={t.ui.close}>
          {t.ui.close}
        </button>
        <button
          type="button"
          data-prev=""
          className="btn-light absolute top-1/2 left-4"
          aria-label={t.ui.prev}
          hidden
        >
          ‹
        </button>
        <button
          type="button"
          data-next=""
          className="btn-light absolute top-1/2 right-4"
          aria-label={t.ui.next}
          hidden
        >
          ›
        </button>
      </dialog>
    </>
  );
}
