import type { LocalizedProduct } from "@/data/products";
import { localeMeta, type Dictionary, type Locale } from "@/i18n";
import { ProductCard } from "./ProductCard";
import { SectionHeader } from "./ui/SectionHeader";

type Props = { t: Dictionary; other: Locale; o: Dictionary; products: LocalizedProduct[] };

export function Products({ t, other, o, products }: Props) {
  return (
    <section id="products" aria-labelledby="products-title" className="mx-auto max-w-page px-6 pt-24 sm:pt-32">
      {/* The echo line is in the other language but lines up with the heading above it. */}
      <SectionHeader
        id="products-title"
        label={t.products.eyebrow}
        title={t.products.title}
        sub={
          <p lang={other} dir={localeMeta[other].dir} className={`mt-5 text-lead text-muted ${other === "ar" ? "text-left" : "text-right"}`}>
            {o.products.echo}
          </p>
        }
      />
      <div className="mt-14 flex flex-col gap-6">
        {products.map((product, i) => (
          <ProductCard key={product.slug} product={product} index={i} t={t} />
        ))}
      </div>
    </section>
  );
}
