# Informe de mejoras — nueva web de WhyNot Interior Design frente a la versión original

- Versión original: https://whynotinteriordesign.com (React 19 + Vite, renderizada en el navegador, Cloudflare)
- Versión nueva: https://retuertographic.github.io/whynot/ (Next.js exportado como HTML estático, GitHub Pages)
- Fecha de medición: 2 de diciembre de 2026

## Metodología

Chromium (Playwright), sin caché, en escritorio (1440×900) y en móvil emulado (390×844, pantalla 3×,
red limitada a 1,6 Mbit/s con 150 ms de latencia y CPU 4× más lenta). Tres pases; se muestra la mediana.
"Peso total" es lo descargado tras recorrer la página entera (imágenes diferidas y vídeo incluidos).
La versión nueva se midió con el build de producción servido en local, porque GitHub Pages aún no está
activado en el repositorio: en escritorio el tiempo de respuesta del servidor (TTFB) no es comparable;
en móvil la latencia simulada de 150 ms domina en ambos casos. Son mediciones de laboratorio
orientativas, no datos de visitas reales.

## 1. Resumen

La web original ya está bien hecha: es ligera, moderna, rápida en escritorio y tiene buenas
cabeceras de seguridad. Su punto débil es que **todo el contenido se genera con JavaScript en el
navegador**: el HTML que reciben Google, las IA y las redes sociales es una página vacía.

La nueva web mantiene el diseño y el texto idénticos (comparados píxel a píxel a 1440 y 390 px) y:

- entrega **todo el contenido en el HTML** (0 → 3.987 caracteres legibles sin JavaScript, con su `<h1>`);
- pesa **un 40–45 % menos** al recorrerla entera y usa **un 97 % menos de JavaScript** (75 → 2 KB);
- muestra el contenido principal en móvil **3 veces antes** (LCP 1,69 → 0,56 s) y sin saltos (CLS 0,025 → 0);
- añade imagen para compartir, datos estructurados, sitemap con imágenes, `llms.txt` y una página 404 real.

## 2. Rendimiento (mediana de 3 pases)

| Medida | Original | Nueva web |
|---|---|---|
| Peso total al recorrer la página · escritorio | 1,46 MB | **0,81 MB** (−45 %) |
| Peso total al recorrer la página · móvil | 1,14 MB | **0,69 MB** (−40 %) |
| Peso de la carga inicial · escritorio | 1,36 MB | **0,77 MB** |
| Peso de la carga inicial · móvil | 0,66 MB | **0,44 MB** |
| JavaScript | 75 KB (React completo) | **2 KB** |
| HTML + CSS | 2 KB + 6 KB (HTML vacío) | **11 KB** (página completa, CSS incluido) |
| Primer contenido visible (FCP) · móvil | 0,97 s | **0,39 s** |
| Contenido principal visible (LCP) · móvil | 1,69 s | **0,56 s** |
| Estabilidad visual (CLS) · móvil | 0,025 | **0,000** |
| LCP · escritorio | 0,29 s | < 0,1 s (servidor local, no comparable) |

Desglose del peso total en escritorio: vídeo 797 → 524 KB, imágenes 546 → 237 KB,
JavaScript 75 → 2 KB, fuentes 38 → 37 KB.

### Optimizaciones aplicadas

- **HTML completo**: la página se genera al publicar, no en el navegador del visitante.
- **Sin framework en el navegador**: se elimina el runtime de React/Next.js; un script propio de 2 KB
  hace el vídeo del encabezado y el visor de imágenes (flechas, teclado, deslizar en móvil).
- **CSS en línea**: HTML y estilos llegan en una sola petición de 11 KB.
- **Imágenes AVIF con WebP de reserva** y tamaños adaptados a cada pantalla (−30 % a −45 %).
- **Imagen del encabezado precargada** con prioridad alta (es el LCP en móvil).
- **Vídeo recodificado con la misma calidad** (medida SSIM): webm 815 → 537 KB, mp4 1.371 → 927 KB,
  móvil 485 → 371 KB. Empieza cuando la página ya ha cargado, sin parpadeo, y no se descarga con
  "Ahorro de datos" o conexiones 2G.
- **Tipografía** Montserrat Variable alojada en la propia web y precargada.

## 3. SEO y visibilidad en buscadores e IA

| Elemento | Original | Nueva web |
|---|---|---|
| Contenido en el HTML | Ninguno (`<div id="root"></div>`) | Página completa |
| Título principal `<h1>` sin JavaScript | No | Sí |
| Imagen al compartir (Open Graph / X) | No (tarjeta pequeña sin imagen) | Imagen de marca 1200×630, tarjeta grande |
| Datos estructurados | Ninguno | Servicio profesional con catálogo de precios, persona (Kate), libro, preguntas frecuentes y sitio web |
| sitemap.xml | Solo la URL | URL + 6 imágenes |
| llms.txt / llm.txt / llms-full.txt | Devuelven la página vacía con código 200 | Resumen y texto completo para IA |
| URL inexistentes | Responden 200 con la página vacía (error "soft 404") | Página 404 real con código 404 |
| Textos alternativos de los makeovers | Genéricos | Incluyen el texto escrito en cada imagen |
| Icono para móvil y manifiesto | No | apple-touch-icon y web manifest |

## 4. Seguridad y privacidad

| Aspecto | Original | Nueva web |
|---|---|---|
| Plataforma | Web estática (buena base) | Web estática: sin CMS, base de datos ni panel |
| Cabeceras de seguridad (CSP, HSTS, etc.) | Muy completas (Cloudflare) | GitHub Pages solo aplica HTTPS/HSTS; ver pendientes |
| Cookies y terceros | Ninguna cookie; el script de Cloudflare Web Analytics lo bloquea la propia CSP (la analítica no funciona y aparece un error en consola) | Ninguna cookie ni script de terceros |
| Enlaces externos | `noopener noreferrer` | Igual |

## 5. Accesibilidad

- Se mantiene lo que el original ya hacía bien: foco visible, `prefers-reduced-motion`, visor con
  `<dialog>` accesible, contraste correcto.
- El foco vuelve a la imagen pulsada al cerrar el visor.
- Contenido legible sin JavaScript y con lectores que no lo ejecutan.

## 6. Mantenimiento

- Código versionado en git; publicación automática en cada cambio (GitHub Actions → GitHub Pages).
- Textos, precios y datos de contacto centralizados en un único archivo (`data.ts`).
- Diseño idéntico al original (comparación píxel a píxel; solo cambia el fotograma del vídeo).

## 7. Pendiente y limitaciones

- **Publicación**: activar GitHub Pages en el repositorio (Settings → Pages → Source: GitHub Actions).
  Después se repetirán las mediciones sobre la URL pública.
- **Dominio y cabeceras**: lo ideal es publicar la nueva versión en el Cloudflare actual de
  whynotinteriordesign.com (Cloudflare Pages), que conserva sus cabeceras de seguridad y permite caché
  larga; canonical, sitemap y llms.txt se actualizan solos con la URL.
- **Aviso legal y política de privacidad**: el original indica "coming soon". Para una web profesional
  en España la LSSI-CE exige aviso legal con los datos del titular; hay que redactarlos con los datos de
  Kate (no se han inventado).
- **Analítica**: si se quiere medir visitas, elegir una herramienta sin cookies o añadir aviso de
  consentimiento.
- **Dato de Instagram**: "731K views in 30 days (6 Nov 2026)" es una cifra fechada; conviene actualizarla.
