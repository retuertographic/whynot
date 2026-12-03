import { EMAIL, INSTAGRAM_URL, SITE_NAME, SITE_URL, WHATSAPP_DISPLAY } from "./data";
import { type Locale, content, locales } from "./content";
import { absLocaleUrl } from "./structuredData";

const contact = `- Email: ${EMAIL}
- WhatsApp: ${WHATSAPP_DISPLAY}
- Instagram: ${INSTAGRAM_URL}`;

const en = content.en;

export const llmsTxt = `# ${SITE_NAME}

> Kate WhyNot is an interior designer based in Tenerife (Canary Islands, Spain) working with clients worldwide. Private online makeovers, full design projects, project supervision, rental villa styling and 3 free room makeovers every week on Instagram. The website is available in English and Spanish.

## Pages

- [Home, English](${absLocaleUrl("en")}): services and prices, free makeovers, the book "The Expensive Look", about Kate, FAQ and contact.
- [Inicio, español](${absLocaleUrl("es")}): the same page in Spanish.
- [Full text](${SITE_URL}/llms-full.txt): the complete text of the website in both languages.

## Services

${en.services.map((s) => `- ${s.title}: ${s.price}`).join("\n")}

## Contact

${contact}
`;

function fullText(locale: Locale) {
  const t = content[locale];
  return `# ${t.meta.title}

URL: ${absLocaleUrl(locale)}

${t.ui.tagline}

## ${t.hero.title}

${t.hero.text}

${t.glance.map((g) => `- ${g}`).join("\n")}

## ${t.servicesIntro.label}: ${t.servicesIntro.title}

${t.services.map((s) => `### ${s.title}\n\n${s.text}\n\n${s.price}`).join("\n\n")}

## ${t.makeoversIntro.label}: ${t.makeoversIntro.title}

${t.makeoversIntro.text}

${t.makeoversIntro.note}

## ${t.book.label}: The Expensive Look

${t.book.lead} ${t.book.text} ${t.book.soon}.

${t.book.inside}:
${t.book.insideList.map((b) => `- ${b}`).join("\n")}

## ${t.about.label}: ${t.about.title}

${[t.about.lead, ...t.about.paragraphs].join("\n\n")}

## ${t.faqIntro.label}: ${t.faqIntro.title}

${t.faq.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n")}

## ${t.ui.contact}

${t.contactSection.text}

${contact}
`;
}

export const llmsFullTxt = locales.map(fullText).join("\n---\n\n");
