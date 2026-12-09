import { site } from "@/data/site";
import type { LocalizedProduct } from "@/data/products";
import type { Dictionary, Locale } from "@/i18n";
import { GitHubIcon } from "./icons";
import { Badge } from "./ui/Badge";
import { Button } from "./ui/Button";
import { StitchBand } from "./ui/StitchBand";

// Hero: headline, description and buttons, with a card of the products beside
// them on wide screens (hidden on phones and tablets, where the products follow soon after).

type Props = { lang: Locale; t: Dictionary; products: LocalizedProduct[] };

const headingSize = (lang: Locale) => (lang === "ar" ? "text-display-ar" : "text-display");

export function Hero({ lang, t, products }: Props) {
  const live = products.filter((p) => p.status === "live").length;

  return (
    <section id="top" className="mx-auto max-w-page px-6 pt-14 pb-16 sm:pt-20 sm:pb-24">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16">
        <div className="min-w-0">
          {live > 0 && (
            <Badge tone="live">
              {live === products.length && live > 1 ? t.hero.allLive(live) : t.hero.someLive(live)}
            </Badge>
          )}
          <h1 className={`mt-7 ${headingSize(lang)} text-balance text-ink`}>
            {t.hero.headline} <span className="text-accent">{t.hero.headlineAccent}</span>
          </h1>
          <p className="mt-6 max-w-[34rem] text-lead text-body">{t.hero.description}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button href="#products">{t.hero.cta}</Button>
            <Button href={site.githubOrg} variant="secondary">
              <GitHubIcon className="size-5" />
              {t.hero.github}
            </Button>
          </div>
        </div>

        {/* Each row jumps to that product's section further down the page. */}
        <aside aria-labelledby="hero-products" className="w-[22rem] self-center max-lg:hidden">
          <div className="overflow-hidden rounded-panel border border-line bg-surface">
            <p id="hero-products" className="label-mono px-6 pt-6 text-olive">
              {t.hero.productsLabel}
            </p>
            <ul className="mt-2 divide-y divide-line px-6">
              {products.map((p) => (
                <li key={p.slug}>
                  <a href={`#product-${p.slug}`} className="group flex items-start justify-between gap-4 py-4">
                    <span className="min-w-0">
                      <span className="block font-display text-lg font-semibold text-ink group-hover:text-accent">
                        {p.name}
                      </span>
                      <span className="mt-0.5 block text-sm text-muted">{p.tagline}</span>
                    </span>
                    <Badge tone={p.status === "live" ? "live" : "neutral"} className="shrink-0">
                      {t.products.status[p.status]}
                    </Badge>
                  </a>
                </li>
              ))}
            </ul>
            <StitchBand className="mt-2" />
          </div>
        </aside>
      </div>
    </section>
  );
}
