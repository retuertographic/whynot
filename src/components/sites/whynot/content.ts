import { BASE_PATH, mailtoLink, whatsappLink } from "./data";

export const locales = ["en", "es"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

/** Path of a locale's home page, relative to the site root (English is the default, unprefixed). */
export const localePath = (locale: Locale) => (locale === defaultLocale ? "/" : `/${locale}/`);
/** Same, including the deploy base path, for use in links. */
export const localeHref = (locale: Locale) => `${BASE_PATH}${localePath(locale)}`;

export type Service = { title: string; price: string; text: string };
export type Makeover = { n: string; alt: string };
export type Faq = { q: string; a: string };

const en = {
  htmlLang: "en",
  ogLocale: "en_GB",
  languageName: "English",
  meta: {
    title: "WhyNot Interior Design · Kate WhyNot, interior designer in Tenerife",
    shortTitle: "WhyNot Interior Design · Kate WhyNot",
    description:
      "Interior design in Tenerife and online worldwide. Private online makeovers, full design projects and 3 free room makeovers every week.",
    ogAlt: "WhyNot Interior Design, Tenerife",
    businessDescription:
      "Interior design in Tenerife and online worldwide. Private online makeovers, full design projects, project supervision and rental villa styling.",
    catalogName: "Interior design services",
    jobTitle: "Interior designer",
    worldwide: "Worldwide",
  },
  ui: {
    skipHome: "WhyNot Interior Design, back to the top",
    mainNav: "Main",
    contact: "Contact",
    language: "Language",
    switchTo: "Ver en español",
    switchShort: "ES",
    tagline: "Interior design · Tenerife · online worldwide",
    onInstagram: "on Instagram",
    legalSoon: "Legal notice and privacy notice: coming soon.",
    rights: "WhyNot Interior Design · Tenerife, Spain",
    quickContact: "Quick contact",
    email: "Email",
    toTop: "Back to the top",
    enlarged: "Enlarged image",
    close: "Close",
    prev: "Previous image",
    next: "Next image",
    openLarger: "Open larger",
    atAGlance: "At a glance",
  },
  nav: [
    { href: "#services", label: "Services" },
    { href: "#makeovers", label: "Makeovers" },
    { href: "#book", label: "Book" },
    { href: "#about", label: "About" },
  ],
  hero: {
    title: "Why does your room still look unfinished?",
    text: "I’m Kate, an interior designer in Tenerife. I make homes and rental villas look finished and warm. Send me your room, or let’s work together.",
    sendRoom: "Send me your room",
    workWithMe: "Work with me",
    alt: "Villa terrace at sunset, Tenerife",
    caption: "Concept visualisation",
  },
  glance: [
    "731K Instagram views in 30 days (6 Nov 2026)",
    "15 years in design",
    "Based in Tenerife",
    "Working worldwide",
  ],
  servicesIntro: { label: "Services", title: "How I can help", ask: "Ask about this" },
  services: [
    {
      title: "Private online makeover",
      price: "€100 · 5 working days",
      text: "Send me photos, measurements and your goal. Within 5 working days you’ll get a written plan for your room: what’s not working, what to keep, remove and add, the layout, a suggested palette with paint codes, the right sizes for curtains, rugs and art, and a shopping list of 5–10 pieces to look for. One round of follow-up questions by email is included. You choose the pieces that suit your budget; specific products picked for a set budget are part of the full design project.",
    },
    {
      title: "Full design project",
      price: "€50/m²",
      text: "From moodboard to final specification: concept, space planning, 3D visuals, technical drawings, custom furniture, materials and specification, including specific products picked for your budget.",
    },
    {
      title: "Project supervision",
      price: "€900/month",
      text: "Four site visits a month: site supervision, contractor liaison, purchasing, delivery and quality control.",
    },
    {
      title: "Rental villa styling",
      price: "€300–500",
      text: "Styling for holiday villas and rental homes, so the space feels finished, warm and ready to show.",
    },
  ] as Service[],
  makeoversIntro: {
    label: "Free makeovers",
    title: "Want your room to be next?",
    text: "3 free room makeovers every week. I choose the rooms and show, step by step, what I would change and why. Send 3 photos to my Instagram DM with the word WHYNOT. I can’t choose every room, but I look at every one.",
    note: "A free makeover covers one view of one room. For a concept for the whole room, book a private makeover.",
    watch: "Watch makeovers on Instagram",
    caption: (n: string) => `Makeover ${n} · concept render`,
  },
  makeovers: [
    { n: "05", alt: "Living room makeover, before and after: same sofa, same walls, the right proportions" },
    {
      n: "07",
      alt: "Living room with fireplace makeover, before and after: same fireplace, same window, now it has character",
    },
    {
      n: "03",
      alt: "Dining room makeover, before and after: same chairs, same tiles, dinner is served. No renovation",
    },
  ] as Makeover[],
  book: {
    label: "The book",
    lead: "Five simple steps to make an ordinary room feel like it cost a fortune.",
    text: "The method I use with clients, with the exact numbers, diagrams and seven real rooms.",
    inside: "Inside",
    insideList: [
      "Five steps: palette, edit, curtains, rug and art, light and texture",
      "Five palettes that work in most homes",
      "Right vs Wrong diagrams, with the numbers",
      "A 15-minute room audit you can do with your phone in hand",
    ],
    lookInside: "Look inside",
    openSpreads: "Open the book spreads larger",
    tap: "Tap to look inside",
    click: "Click to look inside",
    soon: "Coming soon on Amazon",
    notify: "Tell me when it’s out",
    notifyNote: "This opens WhatsApp with a message to me. I’ll use your number only to tell you when the book is out.",
    coverAlt: "The Expensive Look by Kate WhyNot, book cover",
    spreadsAlt: "The Expensive Look: book and inside pages with diagrams and before/after examples",
  },
  about: {
    label: "The designer",
    title: "Hello, I’m Kate.",
    portraitAlt: "Portrait of Kate, interior designer and founder of WhyNot",
    lead: "Interior designer and founder of WHYNOT. Ukrainian, with 15 years in design and a background in Kyiv, now based in Tenerife, and with opinions on where your rug should end.",
    paragraphs: [
      "Five years ago I left my whole life in Ukraine behind and started again in Tenerife: a new country, a new business, a reputation to build from scratch. My experience came with me.",
      "Today I design private homes, interiors for residential developments and commercial spaces, and I collaborate with international manufacturers.",
      "My favourite part is finding the idea that makes everything fall into place. Sometimes it takes a renovation. Sometimes it takes moving one thing, and having the nerve to remove three others.",
    ],
    cta: "Let’s talk about your space",
  },
  faqIntro: { label: "Questions", title: "Good to know" },
  faq: [
    {
      q: "How do I get a free makeover?",
      a: "Send 3 photos of your room to my Instagram DM with the word WHYNOT. I do 3 free room makeovers every week and show, step by step, what I would change and why. I can’t choose every room, but I look at every one. A free makeover covers one view of one room.",
    },
    {
      q: "When is the book out?",
      a: "The Expensive Look is coming soon on Amazon. I don’t have a date yet. Send me a WhatsApp and I’ll tell you when it’s out.",
    },
    {
      q: "How much does a design project cost?",
      a: "A full design project is €50/m², from moodboard to final specification. Project supervision is €900/month for four site visits. Rental villa styling is €300–500. A private online makeover is €100 and takes 5 working days.",
    },
    {
      q: "Can you style my villa for rental photos?",
      a: "Yes, rental villa styling is one of my services. Send me a message with a few details about the property.",
    },
    { q: "Do you work outside Tenerife?", a: "I’m based in Tenerife and I work with clients worldwide." },
  ] as Faq[],
  contactSection: {
    title: "Let’s talk about your space.",
    text: "Based in Tenerife, working with clients worldwide. Write to me wherever is easiest.",
  },
  links: {
    whatsapp: whatsappLink("Hello Kate, I found you through your website and I’d like to talk about my space."),
    work: whatsappLink("Hello Kate, I’d like to work with you on my space. Could you tell me how we can start?"),
    service: (title: string) =>
      whatsappLink(`Hello Kate, I’m interested in the “${title}” service. Could you tell me more?`),
    email: mailtoLink("Enquiry from the website"),
    book: whatsappLink("Hello Kate, please let me know when your book The Expensive Look is out."),
  },
  notFound: {
    title: "Page not found · WhyNot Interior Design",
    label: "Error 404",
    heading: "This room doesn’t exist.",
    text: "The page you were looking for isn’t here.",
    back: "Back to the home page",
  },
};

export type Content = typeof en;

const es: Content = {
  htmlLang: "es",
  ogLocale: "es_ES",
  languageName: "Español",
  meta: {
    title: "WhyNot Interior Design · Kate WhyNot, interiorista en Tenerife",
    shortTitle: "WhyNot Interior Design · Kate WhyNot",
    description:
      "Diseño de interiores en Tenerife y online para todo el mundo. Makeovers online privados, proyectos de diseño completos y 3 makeovers gratis cada semana.",
    ogAlt: "WhyNot Interior Design, Tenerife",
    businessDescription:
      "Diseño de interiores en Tenerife y online para todo el mundo. Makeovers online privados, proyectos de diseño completos, dirección de obra y estilismo de villas de alquiler.",
    catalogName: "Servicios de diseño de interiores",
    jobTitle: "Interiorista",
    worldwide: "Todo el mundo",
  },
  ui: {
    skipHome: "WhyNot Interior Design, volver arriba",
    mainNav: "Principal",
    contact: "Contacto",
    language: "Idioma",
    switchTo: "View in English",
    switchShort: "EN",
    tagline: "Diseño de interiores · Tenerife · online en todo el mundo",
    onInstagram: "en Instagram",
    legalSoon: "Aviso legal y política de privacidad: próximamente.",
    rights: "WhyNot Interior Design · Tenerife, España",
    quickContact: "Contacto rápido",
    email: "Email",
    toTop: "Volver arriba",
    enlarged: "Imagen ampliada",
    close: "Cerrar",
    prev: "Imagen anterior",
    next: "Imagen siguiente",
    openLarger: "Ampliar",
    atAGlance: "En resumen",
  },
  nav: [
    { href: "#services", label: "Servicios" },
    { href: "#makeovers", label: "Makeovers" },
    { href: "#book", label: "Libro" },
    { href: "#about", label: "Sobre mí" },
  ],
  hero: {
    title: "¿Por qué tu casa sigue pareciendo sin terminar?",
    text: "Soy Kate, interiorista en Tenerife. Hago que casas y villas de alquiler se vean terminadas y acogedoras. Envíame tu espacio o trabajemos juntos.",
    sendRoom: "Envíame tu espacio",
    workWithMe: "Trabaja conmigo",
    alt: "Terraza de una villa al atardecer, Tenerife",
    caption: "Visualización conceptual",
  },
  glance: [
    "731 mil visualizaciones en Instagram en 30 días (6 nov 2026)",
    "15 años en diseño",
    "Con base en Tenerife",
    "Trabajo en todo el mundo",
  ],
  servicesIntro: { label: "Servicios", title: "Cómo puedo ayudarte", ask: "Pregúntame por esto" },
  services: [
    {
      title: "Makeover online privado",
      price: "100 € · 5 días laborables",
      text: "Envíame fotos, medidas y tu objetivo. En 5 días laborables recibirás un plan escrito para tu espacio: qué no funciona, qué conservar, quitar y añadir, la distribución, una paleta sugerida con códigos de pintura, las medidas correctas de cortinas, alfombras y cuadros, y una lista de compra de 5 a 10 piezas que buscar. Incluye una ronda de preguntas de seguimiento por email. Tú eliges las piezas que encajan con tu presupuesto; la selección de productos concretos para un presupuesto fijo forma parte del proyecto de diseño completo.",
    },
    {
      title: "Proyecto de diseño completo",
      price: "50 €/m²",
      text: "Del moodboard a la especificación final: concepto, distribución, visualizaciones 3D, planos técnicos, mobiliario a medida, materiales y especificación, con productos concretos elegidos para tu presupuesto.",
    },
    {
      title: "Dirección de obra",
      price: "900 €/mes",
      text: "Cuatro visitas a la obra al mes: supervisión, coordinación con los profesionales, compras, entregas y control de calidad.",
    },
    {
      title: "Estilismo de villas de alquiler",
      price: "300–500 €",
      text: "Estilismo para villas vacacionales y viviendas de alquiler, para que el espacio se vea terminado, acogedor y listo para enseñar.",
    },
  ],
  makeoversIntro: {
    label: "Makeovers gratis",
    title: "¿Quieres que tu espacio sea el siguiente?",
    text: "3 makeovers gratis cada semana. Yo elijo los espacios y muestro, paso a paso, qué cambiaría y por qué. Envía 3 fotos por mensaje directo a mi Instagram con la palabra WHYNOT. No puedo elegirlos todos, pero los miro todos.",
    note: "Un makeover gratis cubre una vista de una estancia. Para un concepto de la estancia completa, reserva un makeover privado.",
    watch: "Ver makeovers en Instagram",
    caption: (n: string) => `Makeover ${n} · render conceptual`,
  },
  makeovers: [
    { n: "05", alt: "Makeover de un salón, antes y después: el mismo sofá, las mismas paredes, las proporciones correctas" },
    {
      n: "07",
      alt: "Makeover de un salón con chimenea, antes y después: la misma chimenea, la misma ventana, ahora con carácter",
    },
    {
      n: "03",
      alt: "Makeover de un comedor, antes y después: las mismas sillas, los mismos azulejos, la cena está servida. Sin reforma",
    },
  ],
  book: {
    label: "El libro",
    lead: "Cinco pasos sencillos para que una habitación corriente parezca haber costado una fortuna.",
    text: "El método que uso con mis clientes, con las medidas exactas, diagramas y siete espacios reales.",
    inside: "Qué incluye",
    insideList: [
      "Cinco pasos: paleta, depurar, cortinas, alfombra y cuadros, luz y textura",
      "Cinco paletas que funcionan en la mayoría de las casas",
      "Diagramas de bien y mal, con las medidas",
      "Una revisión de tu espacio en 15 minutos, con el móvil en la mano",
    ],
    lookInside: "Echa un vistazo",
    openSpreads: "Ampliar las páginas del libro",
    tap: "Toca para ver el interior",
    click: "Haz clic para ver el interior",
    soon: "Muy pronto en Amazon",
    notify: "Avísame cuando salga",
    notifyNote: "Se abrirá WhatsApp con un mensaje para mí. Solo usaré tu número para avisarte cuando salga el libro.",
    coverAlt: "The Expensive Look, de Kate WhyNot, portada del libro",
    spreadsAlt: "The Expensive Look: el libro y páginas interiores con diagramas y ejemplos de antes y después",
  },
  about: {
    label: "La diseñadora",
    title: "Hola, soy Kate.",
    portraitAlt: "Retrato de Kate, interiorista y fundadora de WhyNot",
    lead: "Interiorista y fundadora de WHYNOT. Ucraniana, con 15 años en diseño y formación en Kiev, ahora en Tenerife, y con opiniones sobre dónde debería terminar tu alfombra.",
    paragraphs: [
      "Hace cinco años dejé toda mi vida en Ucrania y empecé de nuevo en Tenerife: un país nuevo, un negocio nuevo, una reputación que construir desde cero. Mi experiencia vino conmigo.",
      "Hoy diseño viviendas particulares, interiores para promociones residenciales y espacios comerciales, y colaboro con fabricantes internacionales.",
      "Lo que más me gusta es encontrar la idea que hace que todo encaje. A veces hace falta una reforma. A veces basta con mover una cosa y tener el valor de quitar otras tres.",
    ],
    cta: "Hablemos de tu espacio",
  },
  faqIntro: { label: "Preguntas", title: "Conviene saber" },
  faq: [
    {
      q: "¿Cómo consigo un makeover gratis?",
      a: "Envía 3 fotos de tu espacio por mensaje directo a mi Instagram con la palabra WHYNOT. Hago 3 makeovers gratis cada semana y muestro, paso a paso, qué cambiaría y por qué. No puedo elegirlos todos, pero los miro todos. Un makeover gratis cubre una vista de una estancia.",
    },
    {
      q: "¿Cuándo sale el libro?",
      a: "The Expensive Look saldrá muy pronto en Amazon. Todavía no tengo fecha. Escríbeme por WhatsApp y te avisaré cuando salga.",
    },
    {
      q: "¿Cuánto cuesta un proyecto de diseño?",
      a: "Un proyecto de diseño completo cuesta 50 €/m², del moodboard a la especificación final. La dirección de obra cuesta 900 €/mes con cuatro visitas. El estilismo de villas de alquiler cuesta 300–500 €. Un makeover online privado cuesta 100 € y tarda 5 días laborables.",
    },
    {
      q: "¿Puedes preparar mi villa para las fotos del alquiler?",
      a: "Sí, el estilismo de villas de alquiler es uno de mis servicios. Envíame un mensaje con algunos detalles de la propiedad.",
    },
    { q: "¿Trabajas fuera de Tenerife?", a: "Tengo mi base en Tenerife y trabajo con clientes de todo el mundo." },
  ],
  contactSection: {
    title: "Hablemos de tu espacio.",
    text: "Con base en Tenerife, trabajo con clientes de todo el mundo. Escríbeme por donde te resulte más cómodo.",
  },
  links: {
    whatsapp: whatsappLink("Hola Kate, te he encontrado a través de tu web y me gustaría hablar de mi espacio."),
    work: whatsappLink("Hola Kate, me gustaría trabajar contigo en mi espacio. ¿Me cuentas cómo empezamos?"),
    service: (title: string) => whatsappLink(`Hola Kate, me interesa el servicio «${title}». ¿Me cuentas más?`),
    email: mailtoLink("Consulta desde la web"),
    book: whatsappLink("Hola Kate, avísame cuando salga tu libro The Expensive Look, por favor."),
  },
  notFound: {
    title: "Página no encontrada · WhyNot Interior Design",
    label: "Error 404",
    heading: "Esta habitación no existe.",
    text: "La página que buscabas no está aquí.",
    back: "Volver a la página de inicio",
  },
};

export const content: Record<Locale, Content> = { en, es };
