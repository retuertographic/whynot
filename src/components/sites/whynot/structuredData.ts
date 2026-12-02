import {
  EMAIL,
  INSTAGRAM_URL,
  SITE_NAME,
  SITE_URL,
  WHATSAPP_DISPLAY,
  asset,
  faq,
  services,
} from "./data";

const url = `${SITE_URL}/`;
/** Absolute URL for a public asset, independent of the deploy base path. */
export const absAsset = (p: string) => (asset(p).startsWith("http") ? asset(p) : new URL(asset(p), url).href);

export function structuredData() {
  const business = {
    "@type": ["ProfessionalService", "HomeAndConstructionBusiness"],
    "@id": `${url}#business`,
    name: SITE_NAME,
    alternateName: "WHYNOT",
    description:
      "Interior design in Tenerife and online worldwide. Private online makeovers, full design projects, project supervision and rental villa styling.",
    url,
    email: EMAIL,
    telephone: WHATSAPP_DISPLAY.replace(/\s/g, ""),
    image: absAsset("og-image.jpg"),
    logo: absAsset("icon-512.png"),
    address: { "@type": "PostalAddress", addressRegion: "Tenerife", addressCountry: "ES" },
    areaServed: [{ "@type": "Place", name: "Tenerife" }, { "@type": "Place", name: "Worldwide" }],
    sameAs: [INSTAGRAM_URL],
    founder: { "@id": `${url}#kate` },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Interior design services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        name: s.title,
        description: s.text,
        priceSpecification: { "@type": "PriceSpecification", priceCurrency: "EUR", description: s.price },
      })),
    },
  };
  const person = {
    "@type": "Person",
    "@id": `${url}#kate`,
    name: "Kate WhyNot",
    jobTitle: "Interior designer",
    worksFor: { "@id": `${url}#business` },
    image: absAsset("kateryna-portrait-960.webp"),
    sameAs: [INSTAGRAM_URL],
  };
  const book = {
    "@type": "Book",
    name: "The Expensive Look",
    author: { "@id": `${url}#kate` },
    description: "Five simple steps to make an ordinary room feel like it cost a fortune.",
    image: absAsset("book-cover-900.webp"),
  };
  const faqPage = {
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  const website = { "@type": "WebSite", "@id": `${url}#website`, name: SITE_NAME, url, inLanguage: "en" };
  return { "@context": "https://schema.org", "@graph": [business, person, book, faqPage, website] };
}
