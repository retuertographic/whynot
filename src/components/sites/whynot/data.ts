export const SITE_NAME = "WhyNot Interior Design";
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://whynotinteriordesign.com").replace(/\/$/, "");
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** Prefix a public asset path with the deploy base path. */
export const asset = (p: string) => `${BASE_PATH}/sites/whynot/${p}`;

export const EMAIL = "info@whynotinteriordesign.com";
export const WHATSAPP_NUMBER = "34613217084";
export const WHATSAPP_DISPLAY = "+34 613 21 70 84";
export const INSTAGRAM_HANDLE = "@whynot.interiordesign";
export const INSTAGRAM_URL = "https://www.instagram.com/whynot.interiordesign/";
export const INSTAGRAM_DM_URL = "https://ig.me/m/whynot.interiordesign";

const IG_VIEWS = "731K";
const IG_VIEWS_DATE = "6 Nov 2026";
const PRICE_ONLINE = "€100";
const PRICE_PROJECT = "€50/m²";
const PRICE_VILLA = "€300–500";
const PRICE_SUPERVISION = "€900/month";

export const whatsappLink = (text = "") =>
  `https://wa.me/${WHATSAPP_NUMBER}` + (text ? `?text=${encodeURIComponent(text)}` : "");
export const mailtoLink = (subject = "") =>
  `mailto:${EMAIL}` + (subject ? `?subject=${encodeURIComponent(subject)}` : "");

export const WHATSAPP_HREF = whatsappLink("Hello Kate, I found you through your website.");
export const EMAIL_HREF = mailtoLink("Enquiry from the website");
export const BOOK_HREF = mailtoLink("Tell me when The Expensive Look is out");

export const external = { target: "_blank", rel: "noopener noreferrer" } as const;

export const nav = [
  { href: "#services", label: "Services" },
  { href: "#makeovers", label: "Makeovers" },
  { href: "#book", label: "Book" },
  { href: "#about", label: "About" },
];

export const glance = [
  `${IG_VIEWS} Instagram views in 30 days (${IG_VIEWS_DATE})`,
  "15 years in design",
  "Based in Tenerife",
  "Working worldwide",
];

export const services = [
  {
    title: "Private online makeover",
    price: `${PRICE_ONLINE} · 5 working days`,
    text: "Send me photos, measurements and your goal. Within 5 working days you’ll get a written plan for your room: what’s not working, what to keep, remove and add, the layout, a suggested palette with paint codes, the right sizes for curtains, rugs and art, and a shopping list of 5–10 pieces to look for. One round of follow-up questions by email is included. You choose the pieces that suit your budget; specific products picked for a set budget are part of the full design project.",
  },
  {
    title: "Full design project",
    price: PRICE_PROJECT,
    text: "From moodboard to final specification: concept, space planning, 3D visuals, technical drawings, custom furniture, materials and specification, including specific products picked for your budget.",
  },
  {
    title: "Project supervision",
    price: PRICE_SUPERVISION,
    text: "Four site visits a month: site supervision, contractor liaison, purchasing, delivery and quality control.",
  },
  {
    title: "Rental villa styling",
    price: PRICE_VILLA,
    text: "Styling for holiday villas and rental homes, so the space feels finished, warm and ready to show.",
  },
];

export const bookInside = [
  "Five steps: palette, edit, curtains, rug and art, light and texture",
  "Five palettes that work in most homes",
  "Right vs Wrong diagrams, with the numbers",
  "A 15-minute room audit you can do with your phone in hand",
];

/** Full-size image shown in the lightbox (AVIF with WebP fallback). */
export type LightboxImage = { avif: string; webp: string; alt: string };

export const bookSpreads: LightboxImage[] = [
  {
    avif: asset("look-inside-2576.avif"),
    webp: asset("look-inside-2576.webp"),
    alt: "The Expensive Look: book and inside pages with diagrams and before/after examples",
  },
];

export const makeovers = [
  {
    n: "05",
    alt: "Living room makeover, before and after: same sofa, same walls, the right proportions",
  },
  {
    n: "07",
    alt: "Living room with fireplace makeover, before and after: same fireplace, same window, now it has character",
  },
  {
    n: "03",
    alt: "Dining room makeover, before and after: same chairs, same tiles, dinner is served. No renovation",
  },
];

export const makeoverImages: LightboxImage[] = makeovers.map((m) => ({
  avif: asset(`makeover-${m.n}-1080.avif`),
  webp: asset(`makeover-${m.n}-1080.webp`),
  alt: m.alt,
}));

export const faq = [
  {
    q: "How do I get a free makeover?",
    a: "Send 3 photos of your room to my Instagram DM with the word WHYNOT. I do 3 free room makeovers every week and show, step by step, what I would change and why. I can’t choose every room, but I look at every one. A free makeover covers one view of one room.",
  },
  {
    q: "When is the book out?",
    a: "The Expensive Look is coming soon on Amazon. I don’t have a date yet. Send me an email and I’ll tell you when it’s out.",
  },
  {
    q: "How much does a design project cost?",
    a: `A full design project is ${PRICE_PROJECT}, from moodboard to final specification. Project supervision is ${PRICE_SUPERVISION} for four site visits. Rental villa styling is ${PRICE_VILLA}. A private online makeover is ${PRICE_ONLINE} and takes 5 working days.`,
  },
  {
    q: "Can you style my villa for rental photos?",
    a: "Yes, rental villa styling is one of my services. Send me a message with a few details about the property.",
  },
  {
    q: "Do you work outside Tenerife?",
    a: "I’m based in Tenerife and I work with clients worldwide.",
  },
];
