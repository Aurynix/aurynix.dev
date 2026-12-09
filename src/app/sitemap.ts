import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { localePath, locales } from "@/i18n/config";

// One entry per language page, each listing the other as its alternate.
export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(locales.map((l) => [l, `${site.url}${localePath(l)}`]));
  return locales.map((l) => ({
    url: `${site.url}${localePath(l)}`,
    changeFrequency: "monthly",
    priority: 1,
    alternates: { languages },
  }));
}
