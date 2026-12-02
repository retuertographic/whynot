# whynotinteriordesign.com — page brief

- Source: https://whynotinteriordesign.com/ (React 19 + Vite SPA, Tailwind v4, Cloudflare). Only one route
  exists (`sitemap.xml` lists only `/`); navigation is in-page anchors.
- Local route map: `/` → `src/app/page.tsx` → `src/components/sites/whynot/HomePage.tsx`.
- Assets: `public/sites/whynot/` (downloaded from the source root). Font: Montserrat Variable latin woff2
  (`src/components/sites/whynot/fonts/`).
- Tokens: ink `#000`, paper `#f5f5f5`, container 1280px with 20/48px gutters, `.label` 12px/500/0.12em
  uppercase, `.display` 300 weight / 1.1 line-height, body 16px (18px ≥768px), line-height 1.6.

## Sections

1. Header — symbol + "WhyNot" wordmark, anchor nav, black Contact button.
2. Hero (`#top`, black) — h1 "Why does your room still look unfinished?", 2 CTAs, 4:5 looping villa video
   (webm/mp4 desktop, mp4 mobile ≤600px, poster when reduced motion).
3. At a glance strip — 4 facts.
4. Services (`#services`) — 4 cards with price + mailto "Ask about this".
5. Free makeovers (`#makeovers`) — card, CTAs to Instagram, 3 before/after renders (horizontal snap
   scroller on mobile) that open a lightbox gallery (arrows, keyboard, swipe).
6. Book (`#book`) — cover, "Inside" list, look-inside image (lightbox), "Coming soon on Amazon", mailto.
7. About (`#about`) — portrait + bio.
8. FAQ (`#faq`) — 5 `<details>`.
9. Contact (`#contact`) — WhatsApp, email, Instagram.
10. Footer.

## Comparison

Full-page screenshots at 1440×900 and 390×844 (`docs/design-references/whynot/`): page heights match
exactly (6592 px / 8716 px); pixel diff only differs inside the playing hero video.
