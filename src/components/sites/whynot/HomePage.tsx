import { Container } from "./Container";
import { HeroMedia, Lightbox, ZoomButton } from "./Interactive";
import { FloatingContact } from "./FloatingContact";
import { Wordmark } from "./Logo";
import { Picture } from "./Picture";
import {
  BOOK_HREF,
  EMAIL,
  EMAIL_HREF,
  INSTAGRAM_DM_URL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  WHATSAPP_DISPLAY,
  WHATSAPP_HREF,
  bookInside,
  bookSpreads,
  external,
  faq,
  glance,
  mailtoLink,
  makeovers,
  nav,
  services,
} from "./data";

function SectionIntro({ label, title }: { label: string; title: string }) {
  return (
    <>
      <p className="label text-ink/70">{label}</p>
      <h2 className="display mt-4 text-4xl md:text-5xl">{title}</h2>
    </>
  );
}

/** `base` prefixes the in-page anchors when the header is used outside the home page. */
export function SiteHeader({ base = "" }: { base?: string }) {
  return (
    <header className="border-b border-ink/10 bg-white">
      <Container className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-3 md:flex-nowrap md:py-4">
        <a href={`${base}#top`} className="flex items-center gap-3" aria-label="WhyNot Interior Design, back to the top">
          <Wordmark />
        </a>
        {/* Phones: logo + Contact on the first row, the links spread across the second. */}
        <nav aria-label="Main" className="order-last w-full md:order-none md:ml-auto md:w-auto">
          <ul className="label -mx-2 flex items-center justify-between md:mx-0 md:justify-end md:gap-x-6">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={`${base}${n.href}`} className="link inline-block px-2 py-2.5 md:px-0 md:py-1">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a href={`${base}#contact`} className="btn-dark min-h-10 shrink-0 md:min-h-12">
          Contact
        </a>
      </Container>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-ink/10 bg-white">
      {/* Extra bottom space so the floating contact bar never covers the footer. */}
      <Container className="flex flex-wrap items-start justify-between gap-8 pt-10 pb-[calc(2.5rem+4.75rem+env(safe-area-inset-bottom))] sm:pb-28">
        <div>
          <div className="flex items-center gap-3">
            <Wordmark />
          </div>
          <p className="label mt-3 text-ink/70">Interior design · Tenerife · online worldwide</p>
        </div>
        <div className="text-sm">
          <p>
            <a href={EMAIL_HREF} className="link">
              {EMAIL}
            </a>
          </p>
          <p className="mt-2">
            <a href={WHATSAPP_HREF} className="link" {...external}>
              WhatsApp {WHATSAPP_DISPLAY}
            </a>
          </p>
          <p className="mt-2">
            <a href={INSTAGRAM_URL} className="link" {...external}>
              {INSTAGRAM_HANDLE} on Instagram
            </a>
          </p>
          <p className="mt-4 text-ink/70">Legal notice and privacy notice: coming soon.</p>
          <p className="mt-2 text-ink/70">© {new Date().getFullYear()} WhyNot Interior Design · Tenerife, Spain</p>
        </div>
      </Container>
    </footer>
  );
}

export function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section id="top" className="on-dark bg-ink text-white">
          <Container className="grid gap-12 py-16 md:py-24 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="label text-white/70">Interior design · Tenerife · online worldwide</p>
              <h1 className="display mt-6 text-4xl sm:text-5xl lg:text-7xl">Why does your room still look unfinished?</h1>
              <p className="mt-6 max-w-xl text-white/80">
                I’m Kate, an interior designer in Tenerife. I make homes and rental villas look finished and warm. Send
                me your room, or let’s work together.
              </p>
              <div className="cta-group mt-8">
                <a href={INSTAGRAM_DM_URL} className="btn-light" {...external}>
                  Send me your room
                </a>
                <a href="#contact" className="btn-outline-dark">
                  Work with me
                </a>
              </div>
            </div>
            <HeroMedia />
          </Container>
        </section>

        <section aria-label="At a glance" className="border-b border-ink/10 bg-white">
          <Container>
            <ul className="label grid gap-3 py-6 text-center sm:grid-cols-2 lg:grid-cols-4">
              {glance.map((g) => (
                <li key={g}>{g}</li>
              ))}
            </ul>
          </Container>
        </section>

        <section id="services" className="py-16 md:py-24">
          <Container>
            <SectionIntro label="Services" title="How I can help" />
            <ul className="mt-10 grid gap-6 md:grid-cols-2">
              {services.map((s) => (
                <li key={s.title} className="card flex flex-col p-6 md:p-8">
                  <h3 className="text-xl font-medium">{s.title}</h3>
                  <p className="mt-3 flex-1 text-ink/80">{s.text}</p>
                  <p className="mt-6 font-medium">{s.price}</p>
                  <a href={mailtoLink(`Enquiry: ${s.title}`)} className="btn-outline mt-4">
                    Ask about this
                  </a>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        <section id="makeovers" className="pb-16 md:pb-24">
          <Container>
            <div className="card p-6 md:p-12">
              <SectionIntro label="Free makeovers" title="Want your room to be next?" />
              <p className="mt-4 max-w-2xl text-ink/80">
                3 free room makeovers every week. I choose the rooms and show, step by step, what I would change and
                why. Send 3 photos to my Instagram DM with the word WHYNOT. I can’t choose every room, but I look at
                every one.
              </p>
              <p className="mt-3 max-w-2xl text-sm text-ink/70">
                A free makeover covers one view of one room. For a concept for the whole room, book a private makeover.
              </p>
              <div className="cta-group mt-8">
                <a href={INSTAGRAM_DM_URL} className="btn-dark" {...external}>
                  Send me your room
                </a>
                <a href={INSTAGRAM_URL} className="btn-outline" {...external}>
                  Watch makeovers on Instagram
                </a>
              </div>
              <ul className="-mx-6 mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto px-6 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-4 sm:overflow-visible sm:px-0">
                {makeovers.map((m, i) => (
                  <li key={m.n} className="w-[80%] shrink-0 snap-start sm:w-auto">
                    <figure>
                      <ZoomButton
                        set="gallery"
                        index={i}
                        label={`Open larger: ${m.alt}`}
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
                      <figcaption className="label mt-3 text-ink/70">Makeover {m.n} · concept render</figcaption>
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
                  alt="The Expensive Look by Kate WhyNot, book cover"
                  width={900}
                  height={1250}
                  className="relative mx-auto block h-auto w-[70vw] max-w-[450px] sm:w-full"
                />
              </div>
              <div>
                <SectionIntro label="The book" title="The Expensive Look" />
                <p className="mt-4">Five simple steps to make an ordinary room feel like it cost a fortune.</p>
                <p className="mt-2 text-ink/80">
                  The method I use with clients, with the exact numbers, diagrams and seven real rooms.
                </p>
                <h3 className="label mt-8 text-ink/70">Inside</h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 marker:text-ink/50">
                  {bookInside.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <h3 className="label mt-8 text-ink/70">Look inside</h3>
                <ZoomButton set="book" label="Open the book spreads larger" className="mt-3 block w-full cursor-zoom-in">
                  <Picture
                    name="look-inside"
                    widths={[1000]}
                    sizes="(min-width: 1024px) 560px, 90vw"
                    alt={bookSpreads[0].alt}
                    width={1000}
                    height={614}
                    className="h-auto w-full rounded-lg border border-ink/15 bg-white"
                  />
                </ZoomButton>
                <p className="mt-2 text-sm text-ink/70">
                  <span className="sm:hidden">Tap to look inside</span>
                  <span className="hidden sm:inline">Click to look inside</span>
                </p>
                <hr className="mt-8 border-ink/10" />
                <p className="pill mt-6">Coming soon on Amazon</p>
                <div className="cta-group mt-6">
                  <a href={BOOK_HREF} className="btn-dark">
                    Tell me when it’s out
                  </a>
                </div>
                <p className="mt-3 text-sm text-ink/70">
                  This opens an email to me. I’ll use your address only to tell you when the book is out.
                </p>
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
              alt="Portrait of Kate, interior designer and founder of WhyNot"
              width={960}
              height={1280}
              className="aspect-[4/5] w-full rounded-2xl border border-ink/10 object-cover object-[50%_20%]"
            />
            <div>
              <SectionIntro label="The designer" title="Hello, I’m Kate." />
              <p className="mt-6">
                Interior designer and founder of WHYNOT. Ukrainian, with 15 years in design and a background in Kyiv,
                now based in Tenerife, and with opinions on where your rug should end.
              </p>
              <p className="mt-4 text-ink/80">
                Five years ago I left my whole life in Ukraine behind and started again in Tenerife: a new country, a
                new business, a reputation to build from scratch. My experience came with me.
              </p>
              <p className="mt-4 text-ink/80">
                Today I design private homes, interiors for residential developments and commercial spaces, and I
                collaborate with international manufacturers.
              </p>
              <p className="mt-4 text-ink/80">
                My favourite part is finding the idea that makes everything fall into place. Sometimes it takes a
                renovation. Sometimes it takes moving one thing, and having the nerve to remove three others.
              </p>
              <p className="mt-8">
                <a href="#contact" className="btn-dark">
                  Let’s talk about your space
                </a>
              </p>
            </div>
          </Container>
        </section>

        <section id="faq" className="pb-16 md:pb-24">
          <Container>
            <SectionIntro label="Questions" title="Good to know" />
            <div className="mt-10 max-w-3xl space-y-3">
              {faq.map((f) => (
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
              <SectionIntro label="Contact" title="Let’s talk about your space." />
              <p className="mt-4 max-w-2xl text-ink/80">
                Based in Tenerife, working with clients worldwide. Write to me wherever is easiest.
              </p>
              <div className="cta-group mt-8">
                <a href={WHATSAPP_HREF} className="btn-dark" {...external}>
                  WhatsApp {WHATSAPP_DISPLAY}
                </a>
                <a href={EMAIL_HREF} className="btn-outline tracking-normal normal-case">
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
      <SiteFooter />
      <FloatingContact />
      <Lightbox />
    </>
  );
}
