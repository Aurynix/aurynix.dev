import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Metrics } from "@/components/Metrics";
import { Products } from "@/components/Products";
import { HowItsBuilt } from "@/components/HowItsBuilt";
import { Learn } from "@/components/Learn";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { getProducts } from "@/data/products";
import { getDictionary, isLocale, locales } from "@/i18n";
import { StitchBand } from "@/components/ui/StitchBand";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const t = getDictionary(lang);
  // The other language: its "echo" lines appear next to this page's copy.
  const other = locales.find((l) => l !== lang)!;
  const o = getDictionary(other);
  const products = getProducts(lang);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:z-50 focus:rounded-full focus:border focus:border-line focus:bg-surface focus:px-5 focus:py-3 focus:font-semibold focus:text-ink"
      >
        {t.skipLink}
      </a>
      <StitchBand />
      <Header lang={lang} t={t} />
      <main id="main">
        <Hero lang={lang} t={t} other={other} o={o} products={products} />
        <Metrics t={t} />
        <Products t={t} other={other} o={o} products={products} />
        <HowItsBuilt t={t} />
        <Learn lang={lang} t={t} />
        <Contact t={t} other={other} o={o} />
      </main>
      <Footer lang={lang} t={t} products={products} />
    </>
  );
}
