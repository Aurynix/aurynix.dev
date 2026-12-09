import { site } from "@/data/site";
import type { LocalizedProduct } from "@/data/products";
import { localeMeta, type Dictionary, type Locale } from "@/i18n";
import { GitHubIcon } from "./icons";
import { Badge } from "./ui/Badge";
import { Button } from "./ui/Button";
import { StitchLine } from "./ui/StitchBand";

// Bilingual hero: the page's language first (start side), the other language's
// "echo" second, with a dashed red stitch line between. Stacks on phones.

type Props = { lang: Locale; t: Dictionary; other: Locale; o: Dictionary; products: LocalizedProduct[] };

const headingSize = (lang: Locale) => (lang === "ar" ? "text-display-ar" : "text-display");

export function Hero({ lang, t, other, o, products }: Props) {
  const live = products.filter((p) => p.status === "live").length;
  const echo = o.hero.echo;

  return (
    <section id="top" className="mx-auto max-w-page px-6 pt-14 pb-16 sm:pt-20 sm:pb-24">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.55fr)_auto_minmax(0,1fr)] lg:gap-12">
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

        <StitchLine vertical className="max-lg:hidden" />
        <StitchLine className="lg:hidden" />

        <div lang={other} dir={localeMeta[other].dir} className="min-w-0 self-center">
          <p className="text-[15px] font-semibold text-accent">{echo.kicker}</p>
          <p
            role="heading"
            aria-level={2}
            className={`mt-4 font-display ${other === "ar" ? "text-display-ar font-bold" : "text-h2 font-extrabold"} text-balance text-ink`}
          >
            {echo.headline}
          </p>
          <p className="mt-5 max-w-[30rem] text-lead text-body">{echo.body}</p>
        </div>
      </div>
    </section>
  );
}
