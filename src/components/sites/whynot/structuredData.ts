import { EMAIL, INSTAGRAM_URL, SITE_NAME, SITE_URL, WHATSAPP_DISPLAY, asset } from "./data";
import { type Locale, content, localePath } from "./content";

const root = `${SITE_URL}/`;
/** Absolute URL for a public asset, independent of the deploy base path. */
export const absAsset = (p: string) => (asset(p).startsWith("http") ? asset(p) : new URL(asset(p), root).href);
/** Absolute URL of a locale's home page. */
export const absLocaleUrl = (locale: Locale) => `${SITE_URL}${localePath(locale)}`;

export function structuredData(locale: Locale) {
  const t = content[locale];
  const url = absLocaleUrl(locale);
  // The business, person and book are the same entities in every language: shared @ids.
  const business = {
    "@type": ["ProfessionalService", "HomeAndConstructionBusiness"],
    "@id": `${root}#business`,
    name: SITE_NAME,
    alternateName: "WHYNOT",
    description: t.meta.businessDescription,
    url: root,
    email: EMAIL,
    telephone: WHATSAPP_DISPLAY.replace(/\s/g, ""),
    image: absAsset("og-image.jpg"),
    logo: absAsset("icon-512.png"),
    address: { "@type": "PostalAddress", addressRegion: "Tenerife", addressCountry: "ES" },
    areaServed: [{ "@type": "Place", name: "Tenerife" }, { "@type": "Place", name: t.meta.worldwide }],
    availableLanguage: ["en", "es"],
    sameAs: [INSTAGRAM_URL],
    founder: { "@id": `${root}#kate` },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: t.meta.catalogName,
      itemListElement: t.services.map((s) => ({
        "@type": "Offer",
        name: s.title,
        description: s.text,
        priceSpecification: { "@type": "PriceSpecification", priceCurrency: "EUR", description: s.price },
      })),
    },
  };
  const person = {
    "@type": "Person",
    "@id": `${root}#kate`,
    name: "Kate WhyNot",
    jobTitle: t.meta.jobTitle,
    worksFor: { "@id": `${root}#business` },
    image: absAsset("kateryna-portrait-960.webp"),
    sameAs: [INSTAGRAM_URL],
  };
  const book = {
    "@type": "Book",
    "@id": `${root}#book`,
    name: "The Expensive Look",
    author: { "@id": `${root}#kate` },
    description: t.book.lead,
    image: absAsset("book-cover-900.webp"),
  };
  const faqPage = {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    inLanguage: t.htmlLang,
    mainEntity: t.faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  const website = {
    "@type": "WebSite",
    "@id": `${root}#website`,
    name: SITE_NAME,
    url: root,
    inLanguage: ["en", "es"],
  };
  const page = {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: t.meta.title,
    description: t.meta.description,
    inLanguage: t.htmlLang,
    isPartOf: { "@id": `${root}#website` },
    about: { "@id": `${root}#business` },
  };
  return { "@context": "https://schema.org", "@graph": [business, person, book, faqPage, website, page] };
}
