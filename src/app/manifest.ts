import type { MetadataRoute } from "next";
import { SITE_NAME, asset } from "@/components/sites/whynot/data";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: "WhyNot",
    description: "Interior design in Tenerife and online worldwide.",
    start_url: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/`,
    display: "browser",
    background_color: "#f5f5f5",
    theme_color: "#000000",
    icons: [
      { src: asset("favicon.svg"), type: "image/svg+xml", sizes: "any" },
      { src: asset("icon-512.png"), type: "image/png", sizes: "512x512" },
      { src: asset("apple-touch-icon.png"), type: "image/png", sizes: "180x180" },
    ],
  };
}
