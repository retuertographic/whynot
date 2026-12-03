import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SITE_NAME, SITE_URL, asset } from "./data";
import { type Locale, content, locales } from "./content";
import { absLocaleUrl, structuredData } from "./structuredData";
import "@/app/globals.css";

const montserrat = localFont({
  src: "./fonts/montserrat-latin-wght.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-montserrat",
  fallback: ["system-ui", "-apple-system", "Segoe UI", "sans-serif"],
});

export const viewport: Viewport = { themeColor: "#000000", viewportFit: "cover" };

/** Page metadata for a locale, with hreflang alternates for every language. */
export function buildMetadata(locale: Locale): Metadata {
  const t = content[locale];
  const url = absLocaleUrl(locale);
  return {
    metadataBase: new URL(`${SITE_URL}/`),
    title: t.meta.title,
    description: t.meta.description,
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(locales.map((l) => [content[l].htmlLang, absLocaleUrl(l)])),
        "x-default": absLocaleUrl("en"),
      },
    },
    icons: {
      icon: [{ url: asset("favicon.svg"), type: "image/svg+xml" }],
      apple: asset("apple-touch-icon.png"),
    },
    manifest: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/manifest.webmanifest`,
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title: t.meta.shortTitle,
      description: t.meta.description,
      url,
      locale: t.ogLocale,
      alternateLocale: locales.filter((l) => l !== locale).map((l) => content[l].ogLocale),
      images: [{ url: asset("og-image.jpg"), width: 1200, height: 630, alt: t.meta.ogAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: t.meta.shortTitle,
      description: t.meta.description,
      images: [asset("og-image.jpg")],
    },
    robots: { index: true, follow: true },
  };
}

export function RootDocument({
  locale,
  jsonLd = true,
  children,
}: {
  locale: Locale;
  jsonLd?: boolean;
  children: React.ReactNode;
}) {
  return (
    <html lang={content[locale].htmlLang} className={montserrat.variable}>
      <body>
        {children}
        <noscript>
          <style>{".floatbar{transform:none;opacity:1;visibility:visible}"}</style>
        </noscript>
        {jsonLd && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(locale)).replace(/</g, "\\u003c") }}
          />
        )}
        <script src={asset("site.js")} defer />
      </body>
    </html>
  );
}
