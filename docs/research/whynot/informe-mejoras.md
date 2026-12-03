# Informe de mejoras — nueva web de WhyNot Interior Design frente a la versión actual

- Versión actual: https://whynotinteriordesign.com (React 19 + Vite, renderizada en el navegador, Cloudflare)
- Versión nueva: https://whynot.retuertographicdesign.com (inglés) y https://whynot.retuertographicdesign.com/es/ (español); Next.js exportado como HTML estático, GitHub Pages
- Fecha de medición: 3 de diciembre de 2026

El informe tiene dos bloques:

- **A · Mejoras sobre la web actual:** el mismo diseño y los mismos textos, optimizados por dentro.
- **B · Nuevos cambios introducidos:** mejoras de uso que no existían en la web actual.

## Metodología

Chromium (Playwright), sin caché, en escritorio (1440×900) y en móvil emulado (390×844, pantalla 3×,
red limitada a 1,6 Mbit/s con 150 ms de latencia y CPU 4× más lenta). Tres pases; se muestra la mediana.
"Peso total" es lo descargado tras recorrer la página entera (imágenes diferidas y vídeo incluidos).
Ambas versiones se midieron el mismo día en su URL pública. Son mediciones de laboratorio orientativas,
no datos de visitas reales.

## 1. Resumen

La web actual está bien hecha: es ligera, moderna, rápida en escritorio y tiene buenas cabeceras de
seguridad. Su punto débil es que **todo el contenido se genera con JavaScript en el navegador**: el HTML
que reciben Google, las IA y las redes sociales es una página vacía.

**A · Mejoras sobre la web actual** (diseño y textos idénticos, comparados píxel a píxel a 1440 y 390 px):

- todo el contenido en el HTML (0 → 4.020 caracteres legibles sin JavaScript en inglés y 4.392 en español);
- un 39–44 % menos de peso y un 96 % menos de JavaScript (75 → 3 KB);
- contenido principal unas 3 veces antes (LCP 0,55 → 0,18 s en escritorio y 1,70 → 0,60 s en móvil) y sin saltos (CLS 0,025 → 0);
- imagen para compartir, datos estructurados, sitemap con imágenes, `llms.txt` y una página 404 real.

**B · Nuevos cambios introducidos:**

- cabecera móvil ordenada (el botón Contact ya no queda solo en otra fila) y botones a todo el ancho en móvil;
- barra flotante con WhatsApp, email y flecha para volver arriba;
- todos los botones de contacto abren WhatsApp con un mensaje ya escrito;
- web bilingüe: inglés por defecto y español en `/es/`, con SEO propio para cada idioma.

---

# A · Mejoras sobre la web actual

## 2. Rendimiento (mediana de 3 pases)

| Medida | Web actual | Nueva web |
|---|---|---|
| Peso total al recorrer la página · escritorio | 1,46 MB | **0,82 MB** (−44 %) |
| Peso total al recorrer la página · móvil | 1,14 MB | **0,70 MB** (−39 %) |
| Peso de la carga inicial · escritorio | 1,36 MB | **0,78 MB** |
| Peso de la carga inicial · móvil | 0,66 MB | **0,45 MB** |
| JavaScript | 75 KB (React completo) | **3 KB** |
| HTML + CSS | 2 KB + 6 KB (HTML vacío) | **15 KB** (página completa, CSS incluido) |
| Respuesta del servidor (TTFB) · escritorio / móvil | 0,12 / 0,16 s | **0,09 / 0,17 s** |
| Primer contenido visible (FCP) · escritorio | 0,42 s | **0,18 s** |
| Contenido principal visible (LCP) · escritorio | 0,55 s | **0,18 s** |
| Primer contenido visible (FCP) · móvil | 0,99 s | **0,42 s** |
| Contenido principal visible (LCP) · móvil | 1,70 s | **0,60 s** |
| Estabilidad visual (CLS) · móvil | 0,025 | **0,000** |

Desglose del peso total en escritorio: vídeo 797 → 525 KB, imágenes 546 → 240 KB,
JavaScript 75 → 3 KB, fuentes 38 → 38 KB.

El JavaScript sube de 2 a 3 KB respecto a la primera versión del informe por la barra flotante (bloque B).

### Optimizaciones aplicadas

- **HTML completo**: la página se genera al publicar, no en el navegador del visitante.
- **Sin framework en el navegador**: se elimina el runtime de React/Next.js; un script propio de 3 KB
  hace el vídeo del encabezado, el visor de imágenes (flechas, teclado, deslizar en móvil) y la barra flotante.
- **CSS en línea**: HTML y estilos llegan en una sola petición de 15 KB.
- **Imágenes AVIF con WebP de reserva** y tamaños adaptados a cada pantalla (−30 % a −45 %).
- **Imagen del encabezado precargada** con prioridad alta (es el LCP en móvil).
- **Vídeo recodificado con la misma calidad** (medida SSIM): webm 815 → 537 KB, mp4 1.371 → 927 KB,
  móvil 485 → 371 KB. Empieza cuando la página ya ha cargado, sin parpadeo, y no se descarga con
  "Ahorro de datos" o conexiones 2G.
- **Tipografía** Montserrat Variable alojada en la propia web y precargada.

## 3. SEO y visibilidad en buscadores e IA

| Elemento | Web actual | Nueva web |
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

## 4. Seguridad, accesibilidad y mantenimiento

| Aspecto | Web actual | Nueva web |
|---|---|---|
| Plataforma | Web estática (buena base) | Web estática: sin CMS, base de datos ni panel |
| Cabeceras de seguridad (CSP, HSTS, etc.) | Muy completas (Cloudflare) | GitHub Pages solo aplica HTTPS/HSTS; ver pendientes |
| Cookies y terceros | Ninguna cookie; el script de Cloudflare Web Analytics lo bloquea la propia CSP (la analítica no funciona y aparece un error en consola) | Ninguna cookie ni script de terceros |
| Accesibilidad | Buena (foco visible, `prefers-reduced-motion`, visor con `<dialog>`) | Se mantiene; el foco vuelve a la imagen al cerrar el visor; legible sin JavaScript |
| Publicación | Cloudflare | whynot.retuertographicdesign.com con HTTPS obligatorio; github.io y http redirigen con 301 |
| Mantenimiento | Código fuente no disponible | Código en git, publicación automática en cada cambio, textos y precios de los dos idiomas en un solo archivo (`content.ts`) |

El bloque A no cambia nada visible: se comparó píxel a píxel con la web actual y solo cambia el
fotograma inicial del vídeo.

---

# B · Nuevos cambios introducidos

## 5. Experiencia en móvil

| Aspecto | Antes | Ahora |
|---|---|---|
| Cabecera en móvil | El botón Contact queda solo en una segunda fila, debajo del menú | Logo, selector de idioma y Contact en la primera fila; los cuatro enlaces repartidos en la segunda, con zonas de pulsación más grandes |
| Botones en móvil | Cada uno de un ancho distinto | A todo el ancho y del mismo tamaño |
| Contacto mientras se navega | Hay que volver a la cabecera o bajar al final | Barra flotante con WhatsApp, email y flecha para volver arriba; aparece al pasar el encabezado |
| Barra flotante | — | En móvil ocupa el ancho inferior; en ordenador es una cápsula en la esquina; nunca tapa el pie y respeta la zona segura del iPhone |
| Volver arriba | No existe | Flecha dentro de la barra, sin solapes; desplazamiento suave salvo si el usuario prefiere menos movimiento |
| Preguntas frecuentes | Sin indicador | Indicador +/− que muestra que se pueden abrir |

## 6. Web bilingüe

| Aspecto | Antes | Ahora |
|---|---|---|
| Idiomas | Solo inglés | Inglés (por defecto, en `/`) y español (en `/es/`), con selector EN/ES en la cabecera |
| Traducción | — | Todos los textos, precios en formato español, textos alternativos, visor de imágenes y página 404 (bilingüe) |
| Idioma declarado (`<html lang>`) | `en` | `en` o `es` según la página |
| hreflang | No | `en`, `es` y `x-default` en cada página y en el sitemap |
| Título, descripción y vista previa en redes | Solo inglés | En cada idioma (`og:locale` en_GB / es_ES) |
| Datos estructurados, sitemap y llms.txt | Una versión | Ambas versiones enlazadas |

## 7. Contacto por WhatsApp

Antes, varios botones bajaban al final de la página o abrían un email. Ahora todos los botones de
contacto abren WhatsApp con un mensaje ya escrito para ese botón, en el idioma de la página:

| Botón | Mensaje (español) | Mensaje (inglés) |
|---|---|---|
| Contacto (cabecera y 404), Hablemos de tu espacio, WhatsApp (contacto y barra flotante) | Hola Kate, te he encontrado a través de tu web y me gustaría hablar de mi espacio. | Hello Kate, I found you through your website and I’d like to talk about my space. |
| Trabaja conmigo | Hola Kate, me gustaría trabajar contigo en mi espacio. ¿Me cuentas cómo empezamos? | Hello Kate, I’d like to work with you on my space. Could you tell me how we can start? |
| Pregúntame por esto (cada servicio) | Hola Kate, me interesa el servicio «…». ¿Me cuentas más? | Hello Kate, I’m interested in the “…” service. Could you tell me more? |
| Avísame cuando salga (libro) | Hola Kate, avísame cuando salga tu libro The Expensive Look, por favor. | Hello Kate, please let me know when your book The Expensive Look is out. |

Los botones Email e Instagram se mantienen. «Envíame tu espacio» sigue yendo al mensaje directo de
Instagram, donde funcionan los makeovers gratis.

---

## 8. Pendiente y limitaciones

- **Revisión de la traducción**: que Kate revise los textos en español y los mensajes de WhatsApp.
- **Dominio y cabeceras**: lo ideal es publicar la nueva versión en el Cloudflare actual de
  whynotinteriordesign.com (Cloudflare Pages), que conserva sus cabeceras de seguridad y permite caché
  larga; canonical, hreflang, sitemap y llms.txt se actualizan solos con la URL.
- **Aviso legal y política de privacidad**: el original indica "coming soon". Para una web profesional
  en España la LSSI-CE exige aviso legal con los datos del titular; hay que redactarlos con los datos de
  Kate (no se han inventado), en los dos idiomas.
- **Analítica**: para saber cuántos contactos llegan por WhatsApp, elegir una herramienta sin cookies o
  añadir aviso de consentimiento.
- **Dato de Instagram**: "731K views in 30 days (6 Nov 2026)" es una cifra fechada; conviene actualizarla.

Hecho desde la primera versión del informe: subdominio whynot.retuertographicdesign.com activo con HTTPS
obligatorio, y todo el bloque B.
