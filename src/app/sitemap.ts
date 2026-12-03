import type { MetadataRoute } from "next";
import { content, locales } from "@/components/sites/whynot/content";
import { absAsset, absLocaleUrl } from "@/components/sites/whynot/structuredData";

export const dynamic = "force-static";

const images = [
  absAsset("og-image.jpg"),
  absAsset("kateryna-portrait-960.webp"),
  absAsset("book-cover-900.webp"),
  absAsset("makeover-05-1080.webp"),
  absAsset("makeover-07-1080.webp"),
  absAsset("makeover-03-1080.webp"),
];

const languages = Object.fromEntries(locales.map((l) => [content[l].htmlLang, absLocaleUrl(l)]));

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.map((l) => ({
    url: absLocaleUrl(l),
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: l === "en" ? 1 : 0.9,
    alternates: { languages },
    images,
  }));
}
