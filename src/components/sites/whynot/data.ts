export const SITE_NAME = "WhyNot Interior Design";
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://whynotinteriordesign.com").replace(/\/$/, "");
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** Prefix a public asset path with the deploy base path. */
export const asset = (p: string) => `${BASE_PATH}/sites/whynot/${p}`;

export const EMAIL = "info@whynotinteriordesign.com";
export const WHATSAPP_NUMBER = "34613217084";
export const WHATSAPP_DISPLAY = "+34 613 21 70 84";
export const INSTAGRAM_HANDLE = "@whynot.interiordesign";
export const INSTAGRAM_URL = "https://www.instagram.com/whynot.interiordesign/";
export const INSTAGRAM_DM_URL = "https://ig.me/m/whynot.interiordesign";

export const whatsappLink = (text = "") =>
  `https://wa.me/${WHATSAPP_NUMBER}` + (text ? `?text=${encodeURIComponent(text)}` : "");
export const mailtoLink = (subject = "") =>
  `mailto:${EMAIL}` + (subject ? `?subject=${encodeURIComponent(subject)}` : "");

export const external = { target: "_blank", rel: "noopener noreferrer" } as const;

/** Full-size image shown in the lightbox (AVIF with WebP fallback). */
export type LightboxImage = { avif: string; webp: string; alt: string };

export const lightboxImage = (name: string, alt: string): LightboxImage => ({
  avif: asset(`${name}.avif`),
  webp: asset(`${name}.webp`),
  alt,
});
