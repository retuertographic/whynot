import type { Metadata } from "next";
import { Container } from "@/components/sites/whynot/Container";
import { SiteFooter, SiteHeader } from "@/components/sites/whynot/HomePage";

export const metadata: Metadata = { title: "Page not found · WhyNot Interior Design", robots: { index: false } };

export default function NotFound() {
  const home = `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/`;
  return (
    <>
      <SiteHeader base={home} />
      <main>
        <section className="on-dark bg-ink text-white">
          <Container className="py-16 md:py-24">
            <p className="label text-white/70">Error 404</p>
            <h1 className="display mt-6 text-4xl sm:text-5xl lg:text-7xl">This room doesn’t exist.</h1>
            <p className="mt-6 max-w-xl text-white/80">The page you were looking for isn’t here.</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href={home} className="btn-light">
                Back to the home page
              </a>
              <a href={`${home}#contact`} className="btn-outline-dark">
                Contact
              </a>
            </div>
          </Container>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
