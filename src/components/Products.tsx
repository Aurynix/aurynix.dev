import type { LocalizedProduct } from "@/data/products";
import type { Dictionary } from "@/i18n";
import { ProductCard } from "./ProductCard";
import { SectionHeader } from "./ui/SectionHeader";

type Props = { t: Dictionary; products: LocalizedProduct[] };

export function Products({ t, products }: Props) {
  return (
    <section id="products" aria-labelledby="products-title" className="mx-auto max-w-page px-6 pt-24 sm:pt-32">
      <SectionHeader id="products-title" label={t.products.eyebrow} title={t.products.title} />
      <div className="mt-14 flex flex-col gap-6">
        {products.map((product, i) => (
          <ProductCard key={product.slug} product={product} index={i} t={t} />
        ))}
      </div>
    </section>
  );
}
