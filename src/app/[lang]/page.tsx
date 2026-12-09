import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Metrics } from "@/components/Metrics";
import { ServicesMarquee } from "@/components/ServicesMarquee";
import { Products } from "@/components/Products";
import { HowItsBuilt } from "@/components/HowItsBuilt";
import { Learn } from "@/components/Learn";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { getProducts } from "@/data/products";
import { getDictionary, isLocale } from "@/i18n";
import { StitchBand } from "@/components/ui/StitchBand";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const t = getDictionary(lang);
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
        <Hero lang={lang} t={t} products={products} />
        <ServicesMarquee label={t.services.label} items={t.services.items} />
        <Metrics t={t} />
        <Products t={t} products={products} />
        <HowItsBuilt t={t} />
        <Learn lang={lang} t={t} />
        <Contact t={t} />
      </main>
      <Footer lang={lang} t={t} products={products} />
    </>
  );
}
