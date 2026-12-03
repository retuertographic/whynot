import { Container } from "./Container";
import { HeroMedia, Lightbox, ZoomButton } from "./Interactive";
import { FloatingContact } from "./FloatingContact";
import { Wordmark } from "./Logo";
import { Picture } from "./Picture";
import { EMAIL, INSTAGRAM_DM_URL, INSTAGRAM_HANDLE, INSTAGRAM_URL, WHATSAPP_DISPLAY, external } from "./data";
import { type Locale, content, localeHref, locales } from "./content";

function SectionIntro({ label, title }: { label: string; title: string }) {
  return (
    <>
      <p className="label text-ink/70">{label}</p>
      <h2 className="display mt-4 text-4xl md:text-5xl">{title}</h2>
    </>
  );
}

function LanguageSwitch({ locale }: { locale: Locale }) {
  const t = content[locale];
  const other = locales.find((l) => l !== locale) ?? locale;
  return (
    <a
      href={localeHref(other)}
      hrefLang={content[other].htmlLang}
      lang={content[other].htmlLang}
      aria-label={t.ui.switchTo}
      title={t.ui.switchTo}
      className="label link inline-flex min-h-10 items-center px-1"
    >
      {t.ui.switchShort}
    </a>
  );
}

/** `base` prefixes the in-page anchors when the header is used outside the home page. */
export function SiteHeader({ locale, base = "" }: { locale: Locale; base?: string }) {
  const t = content[locale];
  return (
    <header className="border-b border-ink/10 bg-white">
      <Container className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 py-3 md:flex-nowrap md:gap-x-6 md:py-4">
        <a href={`${base}#top`} className="flex items-center gap-3" aria-label={t.ui.skipHome}>
          <Wordmark />
        </a>
        {/* Phones: logo + Contact on the first row, the links spread across the second. */}
        <nav aria-label={t.ui.mainNav} className="order-last w-full md:order-none md:ml-auto md:w-auto">
          <ul className="label -mx-2 flex items-center justify-between md:mx-0 md:justify-end md:gap-x-5 lg:gap-x-6">
            {t.nav.map((n) => (
              <li key={n.href}>
                <a href={`${base}${n.href}`} className="link inline-block px-1.5 py-2.5 whitespace-nowrap min-[400px]:px-2 md:px-0 md:py-1">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex shrink-0 items-center gap-2 md:gap-5">
          <LanguageSwitch locale={locale} />
          <a href={t.links.whatsapp} className="btn-dark min-h-10 shrink-0 px-4 md:min-h-12 md:px-5" {...external}>
            {t.ui.contact}
          </a>
        </div>
      </Container>
    </header>
  );
}

export function SiteFooter({ locale }: { locale: Locale }) {
  const t = content[locale];
  return (
    <footer className="border-t border-ink/10 bg-white">
      {/* Extra bottom space so the floating contact bar never covers the footer. */}
      <Container className="flex flex-wrap items-start justify-between gap-8 pt-10 pb-[calc(2.5rem+4.75rem+env(safe-area-inset-bottom))] sm:pb-28">
        <div>
          <div className="flex items-center gap-3">
            <Wordmark />
          </div>
          <p className="label mt-3 text-ink/70">{t.ui.tagline}</p>
        </div>
        <div className="text-sm">
          <p>
            <a href={t.links.email} className="link">
              {EMAIL}
            </a>
          </p>
          <p className="mt-2">
            <a href={t.links.whatsapp} className="link" {...external}>
              WhatsApp {WHATSAPP_DISPLAY}
            </a>
          </p>
          <p className="mt-2">
            <a href={INSTAGRAM_URL} className="link" {...external}>
              {INSTAGRAM_HANDLE} {t.ui.onInstagram}
            </a>
          </p>
          <p className="mt-4 text-ink/70">{t.ui.legalSoon}</p>
          <p className="mt-2 text-ink/70">© {new Date().getFullYear()} {t.ui.rights}</p>
        </div>
      </Container>
    </footer>
  );
}

export function HomePage({ locale }: { locale: Locale }) {
  const t = content[locale];
  return (
    <>
      <SiteHeader locale={locale} />
      <main>
        <section id="top" className="on-dark bg-ink text-white">
          <Container className="grid gap-12 py-16 md:py-24 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="label text-white/70">{t.ui.tagline}</p>
              <h1 className="display mt-6 text-4xl sm:text-5xl lg:text-7xl">{t.hero.title}</h1>
              <p className="mt-6 max-w-xl text-white/80">{t.hero.text}</p>
              <div className="cta-group mt-8">
                <a href={INSTAGRAM_DM_URL} className="btn-light" {...external}>
                  {t.hero.sendRoom}
                </a>
                <a href={t.links.work} className="btn-outline-dark" {...external}>
                  {t.hero.workWithMe}
                </a>
              </div>
            </div>
            <HeroMedia alt={t.hero.alt} caption={t.hero.caption} />
          </Container>
        </section>

        <section aria-label={t.ui.atAGlance} className="border-b border-ink/10 bg-white">
          <Container>
            <ul className="label grid gap-3 py-6 text-center sm:grid-cols-2 lg:grid-cols-4">
              {t.glance.map((g) => (
                <li key={g}>{g}</li>
              ))}
            </ul>
          </Container>
        </section>

        <section id="services" className="py-16 md:py-24">
          <Container>
            <SectionIntro label={t.servicesIntro.label} title={t.servicesIntro.title} />
            <ul className="mt-10 grid gap-6 md:grid-cols-2">
              {t.services.map((s) => (
                <li key={s.title} className="card flex flex-col p-6 md:p-8">
                  <h3 className="text-xl font-medium">{s.title}</h3>
                  <p className="mt-3 flex-1 text-ink/80">{s.text}</p>
                  <p className="mt-6 font-medium">{s.price}</p>
                  <a href={t.links.service(s.title)} className="btn-outline mt-4" {...external}>
                    {t.servicesIntro.ask}
                  </a>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        <section id="makeovers" className="pb-16 md:pb-24">
          <Container>
            <div className="card p-6 md:p-12">
              <SectionIntro label={t.makeoversIntro.label} title={t.makeoversIntro.title} />
              <p className="mt-4 max-w-2xl text-ink/80">{t.makeoversIntro.text}</p>
              <p className="mt-3 max-w-2xl text-sm text-ink/70">{t.makeoversIntro.note}</p>
              <div className="cta-group mt-8">
                <a href={INSTAGRAM_DM_URL} className="btn-dark" {...external}>
                  {t.hero.sendRoom}
                </a>
                <a href={INSTAGRAM_URL} className="btn-outline" {...external}>
                  {t.makeoversIntro.watch}
                </a>
              </div>
              <ul className="-mx-6 mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto px-6 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-4 sm:overflow-visible sm:px-0">
                {t.makeovers.map((m, i) => (
                  <li key={m.n} className="w-[80%] shrink-0 snap-start sm:w-auto">
                    <figure>
                      <ZoomButton
                        set="gallery"
                        index={i}
                        label={`${t.ui.openLarger}: ${m.alt}`}
                        className="block w-full cursor-zoom-in"
                      >
                        <Picture
                          name={`makeover-${m.n}`}
                          widths={[540]}
                          sizes="(min-width: 640px) 33vw, 80vw"
                          alt={m.alt}
                          width={540}
                          height={960}
                          className="h-auto w-full rounded-2xl border border-ink/10"
                        />
                      </ZoomButton>
                      <figcaption className="label mt-3 text-ink/70">{t.makeoversIntro.caption(m.n)}</figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
            </div>
          </Container>
        </section>

        <section id="book" className="pb-16 md:pb-24">
          <Container>
            <div className="card grid gap-10 p-6 md:p-12 lg:grid-cols-2 lg:items-center lg:gap-16">
              <div className="relative flex items-center justify-center">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[radial-gradient(closest-side,#efe7dc,transparent)]"
                />
                <Picture
                  name="book-cover"
                  widths={[450, 900]}
                  sizes="(min-width: 640px) 450px, 70vw"
                  alt={t.book.coverAlt}
                  width={900}
                  height={1250}
                  className="relative mx-auto block h-auto w-[70vw] max-w-[450px] sm:w-full"
                />
              </div>
              <div>
                <SectionIntro label={t.book.label} title="The Expensive Look" />
                <p className="mt-4">{t.book.lead}</p>
                <p className="mt-2 text-ink/80">{t.book.text}</p>
                <h3 className="label mt-8 text-ink/70">{t.book.inside}</h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 marker:text-ink/50">
                  {t.book.insideList.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <h3 className="label mt-8 text-ink/70">{t.book.lookInside}</h3>
                <ZoomButton set="book" label={t.book.openSpreads} className="mt-3 block w-full cursor-zoom-in">
                  <Picture
                    name="look-inside"
                    widths={[1000]}
                    sizes="(min-width: 1024px) 560px, 90vw"
                    alt={t.book.spreadsAlt}
                    width={1000}
                    height={614}
                    className="h-auto w-full rounded-lg border border-ink/15 bg-white"
                  />
                </ZoomButton>
                <p className="mt-2 text-sm text-ink/70">
                  <span className="sm:hidden">{t.book.tap}</span>
                  <span className="hidden sm:inline">{t.book.click}</span>
                </p>
                <hr className="mt-8 border-ink/10" />
                <p className="pill mt-6">{t.book.soon}</p>
                <div className="cta-group mt-6">
                  <a href={t.links.book} className="btn-dark" {...external}>
                    {t.book.notify}
                  </a>
                </div>
                <p className="mt-3 text-sm text-ink/70">{t.book.notifyNote}</p>
              </div>
            </div>
          </Container>
        </section>

        <section id="about" className="pb-16 md:pb-24">
          <Container className="grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-16">
            <Picture
              name="kateryna-portrait"
              widths={[480, 960]}
              sizes="(min-width: 1280px) 560px, (min-width: 1024px) 45vw, 90vw"
              alt={t.about.portraitAlt}
              width={960}
              height={1280}
              className="aspect-[4/5] w-full rounded-2xl border border-ink/10 object-cover object-[50%_20%]"
            />
            <div>
              <SectionIntro label={t.about.label} title={t.about.title} />
              <p className="mt-6">{t.about.lead}</p>
              {t.about.paragraphs.map((para) => (
                <p key={para} className="mt-4 text-ink/80">
                  {para}
                </p>
              ))}
              <p className="mt-8">
                <a href={t.links.whatsapp} className="btn-dark" {...external}>
                  {t.about.cta}
                </a>
              </p>
            </div>
          </Container>
        </section>

        <section id="faq" className="pb-16 md:pb-24">
          <Container>
            <SectionIntro label={t.faqIntro.label} title={t.faqIntro.title} />
            <div className="mt-10 max-w-3xl space-y-3">
              {t.faq.map((f) => (
                <details key={f.q} className="card group p-5 md:p-6">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-lg font-medium marker:content-none [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span
                      aria-hidden="true"
                      className="relative mt-1.5 size-4 shrink-0 before:absolute before:top-1/2 before:left-0 before:h-px before:w-4 before:bg-ink after:absolute after:top-0 after:left-1/2 after:h-4 after:w-px after:bg-ink after:transition-transform group-open:after:scale-y-0"
                    />
                  </summary>
                  <p className="mt-3 text-ink/80">{f.a}</p>
                </details>
              ))}
            </div>
          </Container>
        </section>

        <section id="contact" className="pb-16 md:pb-24">
          <Container>
            <div className="card p-6 md:p-12">
              <SectionIntro label={t.ui.contact} title={t.contactSection.title} />
              <p className="mt-4 max-w-2xl text-ink/80">{t.contactSection.text}</p>
              <div className="cta-group mt-8">
                <a href={t.links.whatsapp} className="btn-dark" {...external}>
                  WhatsApp {WHATSAPP_DISPLAY}
                </a>
                <a href={t.links.email} className="btn-outline tracking-normal normal-case">
                  {EMAIL}
                </a>
                <a href={INSTAGRAM_URL} className="btn-outline" {...external}>
                  Instagram
                </a>
              </div>
            </div>
          </Container>
        </section>
      </main>
      <SiteFooter locale={locale} />
      <FloatingContact locale={locale} />
      <Lightbox locale={locale} />
    </>
  );
}
