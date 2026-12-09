import { locales, type Locale } from "@/i18n";
import { ogAlt, ogSize, renderOgImage } from "@/components/og/ogImage";

// One card per language (see ogImage.tsx), served at /en/…/en and /ar/…/ar.
// generateImageMetadata (not a static `alt` export) so the alt text follows the
// language. At build time Next calls it without params, so it then lists every
// language; at request time it gets the page language and lists only that one.
export function generateImageMetadata({ params }: { params?: { lang?: Locale } }) {
  const langs = params?.lang ? [params.lang] : locales;
  return langs.map((lang) => ({ id: lang, alt: ogAlt(lang), size: ogSize, contentType: "image/png" }));
}

export default async function Image({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  return renderOgImage(lang);
}
