import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Bricolage_Grotesque, IBM_Plex_Sans_Arabic, Instrument_Sans, JetBrains_Mono, Reem_Kufi } from "next/font/google";
import { site } from "@/data/site";
import { getDictionary, isLocale, localeMeta, localePath, locales } from "@/i18n";
import { themeScript } from "@/components/theme";
import "../globals.css";

// Self-hosted at build time by next/font: no request to Google from visitors.
// Each one is a CSS variable; globals.css maps them to font-display, font-sans,
// font-mono and font-ar-display. Fallback metrics are adjusted by next/font,
// so text does not shift when a font arrives.

// Display, H1–H3 (variable font: 700 and 800 are both in the file).
const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"], display: "swap" });

// Body, buttons, forms.
const instrument = Instrument_Sans({ variable: "--font-instrument", subsets: ["latin"], display: "swap" });

// Labels, numbers, small caps.
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"], display: "swap" });

// Arabic headings. Latin fonts above have no Arabic glyphs, so Arabic text falls through to these.
const reem = Reem_Kufi({ variable: "--font-reem", subsets: ["arabic"], weight: ["500", "700"], display: "swap" });

// Arabic body.
const plexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-plex-ar",
  subsets: ["arabic"],
  weight: ["400", "600"],
  display: "swap",
});

const fontVariables = [bricolage, instrument, jetbrains, reem, plexArabic].map((f) => f.variable).join(" ");

// Only /en and /ar exist; any other first segment is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang).meta;

  return {
    metadataBase: new URL(site.url),
    title: t.title,
    description: t.description,
    applicationName: site.name,
    // English at "/", Arabic at "/ar"; each page names itself and the other.
    alternates: {
      canonical: localePath(lang),
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, localePath(l)])),
        "x-default": "/",
      },
    },
    openGraph: {
      type: "website",
      url: localePath(lang),
      siteName: site.name,
      title: t.title,
      description: t.description,
      locale: localeMeta[lang].ogLocale,
      alternateLocale: locales.filter((l) => l !== lang).map((l) => localeMeta[l].ogLocale),
    },
    twitter: {
      card: "summary_large_image",
      title: t.title,
      description: t.description,
    },
    robots: { index: true, follow: true },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F6EFE3" },
    { media: "(prefers-color-scheme: dark)", color: "#17120F" },
  ],
};

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    // data-theme is set by themeScript before paint, so React must not complain about it.
    <html
      lang={lang}
      dir={localeMeta[lang].dir}
      className={`${fontVariables} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen font-sans">{children}</body>
    </html>
  );
}
