import {
  EMAIL,
  INSTAGRAM_URL,
  SITE_NAME,
  SITE_URL,
  WHATSAPP_DISPLAY,
  bookInside,
  faq,
  glance,
  services,
} from "./data";

const contact = `- Email: ${EMAIL}
- WhatsApp: ${WHATSAPP_DISPLAY}
- Instagram: ${INSTAGRAM_URL}`;

export const llmsTxt = `# ${SITE_NAME}

> Kate WhyNot is an interior designer based in Tenerife (Canary Islands, Spain) working with clients worldwide. Private online makeovers, full design projects, project supervision, rental villa styling and 3 free room makeovers every week on Instagram.

## Pages

- [Home](${SITE_URL}/): services and prices, free makeovers, the book "The Expensive Look", about Kate, FAQ and contact.
- [Full text](${SITE_URL}/llms-full.txt): the complete text of the website.

## Services

${services.map((s) => `- ${s.title}: ${s.price}`).join("\n")}

## Contact

${contact}
`;

export const llmsFullTxt = `# ${SITE_NAME} · Kate WhyNot, interior designer in Tenerife

Interior design · Tenerife · online worldwide

## Why does your room still look unfinished?

I’m Kate, an interior designer in Tenerife. I make homes and rental villas look finished and warm. Send me your room, or let’s work together.

${glance.map((g) => `- ${g}`).join("\n")}

## Services: how I can help

${services.map((s) => `### ${s.title}\n\n${s.text}\n\nPrice: ${s.price}`).join("\n\n")}

## Free makeovers: want your room to be next?

3 free room makeovers every week. I choose the rooms and show, step by step, what I would change and why. Send 3 photos to my Instagram DM with the word WHYNOT. I can’t choose every room, but I look at every one.

A free makeover covers one view of one room. For a concept for the whole room, book a private makeover.

## The book: The Expensive Look

Five simple steps to make an ordinary room feel like it cost a fortune. The method I use with clients, with the exact numbers, diagrams and seven real rooms. Coming soon on Amazon.

Inside:
${bookInside.map((b) => `- ${b}`).join("\n")}

## The designer: hello, I’m Kate

Interior designer and founder of WHYNOT. Ukrainian, with 15 years in design and a background in Kyiv, now based in Tenerife, and with opinions on where your rug should end.

Five years ago I left my whole life in Ukraine behind and started again in Tenerife: a new country, a new business, a reputation to build from scratch. My experience came with me.

Today I design private homes, interiors for residential developments and commercial spaces, and I collaborate with international manufacturers.

My favourite part is finding the idea that makes everything fall into place. Sometimes it takes a renovation. Sometimes it takes moving one thing, and having the nerve to remove three others.

## Questions: good to know

${faq.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n")}

## Contact

Based in Tenerife, working with clients worldwide.

${contact}
`;
