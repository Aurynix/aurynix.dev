import { site } from "@/data/site";
import type { LocalizedProduct } from "@/data/products";
import Image from "next/image";
import type { Dictionary, Locale } from "@/i18n";
import { GitHubIcon } from "./icons";
import { Badge } from "./ui/Badge";
import { Button } from "./ui/Button";
import { StitchLine } from "./ui/StitchBand";

// Hero: headline, description and buttons, with the stitched monogram beside them
// on wide screens (hidden on phones and tablets).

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

        {/* Decorative: the logo's stitched "A" monogram, large. Both colour versions
            are in the page and CSS shows the one for the current theme. */}
        <div aria-hidden className="flex items-center justify-center gap-12 max-lg:hidden">
          <StitchLine vertical className="h-80" />
          <Image src="/brand/aurynix-monogram-light.svg" alt="" width={320} height={320} priority className="size-80 dark:hidden" />
          <Image src="/brand/aurynix-monogram-dark.svg" alt="" width={320} height={320} className="hidden size-80 dark:block" />
        </div>
      </div>
    </section>
  );
}
