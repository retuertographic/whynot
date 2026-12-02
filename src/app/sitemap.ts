import type { MetadataRoute } from "next";
import { SITE_URL } from "@/components/sites/whynot/data";
import { absAsset } from "@/components/sites/whynot/structuredData";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
      images: [
        absAsset("og-image.jpg"),
        absAsset("kateryna-portrait-960.webp"),
        absAsset("book-cover-900.webp"),
        absAsset("makeover-05-1080.webp"),
        absAsset("makeover-07-1080.webp"),
        absAsset("makeover-03-1080.webp"),
      ],
    },
  ];
}
