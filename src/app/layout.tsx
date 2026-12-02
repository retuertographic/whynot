import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SITE_NAME, SITE_URL, BASE_PATH } from "@/components/sites/whynot/data";
import "./globals.css";

const montserrat = localFont({
  src: "../components/sites/whynot/fonts/montserrat-latin-wght.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-montserrat",
});

const description =
  "Interior design in Tenerife and online worldwide. Private online makeovers, full design projects and 3 free room makeovers every week.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "WhyNot Interior Design · Kate WhyNot, interior designer in Tenerife",
  description,
  alternates: { canonical: "/" },
  icons: { icon: `${BASE_PATH}/sites/whynot/favicon.svg` },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: "WhyNot Interior Design · Kate WhyNot",
    description,
    url: "/",
  },
  twitter: { card: "summary" },
};

export const viewport: Viewport = { themeColor: "#000000" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={montserrat.variable}>
      <body>{children}</body>
    </html>
  );
}
