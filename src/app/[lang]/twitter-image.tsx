import { locales } from "@/i18n";
import { ogAlt, ogSize, renderOgImage } from "@/components/og/ogImage";

export const alt = ogAlt;
export const size = ogSize;
export const contentType = "image/png";

// Same card for both languages, built once per language at build time.
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default function Image() {
  return renderOgImage();
}
