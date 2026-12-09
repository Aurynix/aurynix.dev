// Supported languages. English lives at "/", every other language at "/<code>"
// (Arabic at "/ar"). See src/proxy.ts for how a visitor is sent to theirs.

export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

/** Cookie that remembers the last language the visitor chose. */
export const LOCALE_COOKIE = "lang";

/** Public path of a language's page: "/" for English, "/ar" for Arabic. */
export const localePath = (locale: Locale) => (locale === defaultLocale ? "/" : `/${locale}`);

export const isLocale = (value: string | undefined): value is Locale =>
  locales.includes(value as Locale);

export const localeMeta: Record<Locale, { name: string; dir: "ltr" | "rtl"; ogLocale: string }> = {
  en: { name: "English", dir: "ltr", ogLocale: "en_US" },
  ar: { name: "العربية", dir: "rtl", ogLocale: "ar_AR" },
};
