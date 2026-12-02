# WhyNot Interior Design — web

Reconstrucción de [whynotinteriordesign.com](https://whynotinteriordesign.com) con la plantilla
[ai-website-cloner-template](https://github.com/JCodesMore/ai-website-cloner-template) (Next.js 16,
Tailwind CSS v4), optimizada y publicada como sitio estático.

- Página: `src/app/page.tsx` → `src/components/sites/whynot/HomePage.tsx`
- Textos, precios y contacto: `src/components/sites/whynot/data.ts`
- Imágenes, vídeo e iconos: `public/sites/whynot/`; script del vídeo y del visor: `public/sites/whynot/site.js`
- Informe de mejoras: [`docs/research/whynot/informe-mejoras.md`](docs/research/whynot/informe-mejoras.md)
  y [PDF](docs/research/whynot/Informe-mejoras-web-WhyNot-Interior-Design.pdf)
  (fuente A4: `docs/research/whynot/informe/informe.html`)
- Capturas original / clon: `docs/design-references/whynot/`

## Comandos

```bash
npm install
npm run dev     # desarrollo en http://localhost:3000
npm run check   # lint + typecheck + build
STATIC_EXPORT=1 npm run build   # sitio estático en ./out (sin runtime de Next.js en el navegador)
```

El build estático ejecuta `scripts/strip-next-runtime.mjs`, que quita del HTML exportado el
JavaScript de Next.js/React (la página no lo necesita). Cada push a la rama de trabajo publica
`./out` en GitHub Pages (`.github/workflows/pages.yml`).
