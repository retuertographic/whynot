import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SITE_NAME, SITE_URL, asset } from "@/components/sites/whynot/data";
import { structuredData } from "@/components/sites/whynot/structuredData";
import "./globals.css";

const montserrat = localFont({
  src: "../components/sites/whynot/fonts/montserrat-latin-wght.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-montserrat",
  fallback: ["system-ui", "-apple-system", "Segoe UI", "sans-serif"],
});

const description =
  "Interior design in Tenerife and online worldwide. Private online makeovers, full design projects and 3 free room makeovers every week.";

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  title: "WhyNot Interior Design · Kate WhyNot, interior designer in Tenerife",
  description,
  alternates: { canonical: "./" },
  icons: {
    icon: [{ url: asset("favicon.svg"), type: "image/svg+xml" }],
    apple: asset("apple-touch-icon.png"),
  },
  manifest: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/manifest.webmanifest`,
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: "WhyNot Interior Design · Kate WhyNot",
    description,
    url: "./",
    locale: "en_GB",
    images: [{ url: asset("og-image.jpg"), width: 1200, height: 630, alt: "WhyNot Interior Design, Tenerife" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "WhyNot Interior Design · Kate WhyNot",
    description,
    images: [asset("og-image.jpg")],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#000000", viewportFit: "cover" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={montserrat.variable}>
      <body>
        {children}
        <noscript>
          <style>{".floatbar{transform:none;opacity:1;visibility:visible}"}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData()).replace(/</g, "\\u003c") }}
        />
        <script src={asset("site.js")} defer />
      </body>
    </html>
  );
}
