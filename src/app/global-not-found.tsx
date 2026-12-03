import type { Metadata } from "next";
import { Container } from "@/components/sites/whynot/Container";
import { SiteFooter, SiteHeader } from "@/components/sites/whynot/HomePage";
import { RootDocument } from "@/components/sites/whynot/RootDocument";
import { content, localeHref } from "@/components/sites/whynot/content";

export { viewport } from "@/components/sites/whynot/RootDocument";
export const metadata: Metadata = { title: content.en.notFound.title };

/** Unmatched URLs from either language land here, so the page offers both. */
export default function GlobalNotFound() {
  const en = content.en.notFound;
  const es = content.es.notFound;
  const home = localeHref("en");
  return (
    <RootDocument locale="en" jsonLd={false}>
      <SiteHeader locale="en" base={home} />
      <main>
        <section className="on-dark bg-ink text-white">
          <Container className="py-16 md:py-24">
            <p className="label text-white/70">{en.label}</p>
            <h1 className="display mt-6 text-4xl sm:text-5xl lg:text-7xl">{en.heading}</h1>
            <p className="mt-6 max-w-xl text-white/80">{en.text}</p>
            <p lang="es" className="mt-2 max-w-xl text-white/60">
              {es.heading} {es.text}
            </p>
            <div className="cta-group mt-8">
              <a href={home} className="btn-light">
                {en.back}
              </a>
              <a href={localeHref("es")} hrefLang="es" lang="es" className="btn-outline-dark">
                {es.back}
              </a>
            </div>
          </Container>
        </section>
      </main>
      <SiteFooter locale="en" />
    </RootDocument>
  );
}
