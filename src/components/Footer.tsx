import { site } from "@/data/site";
import { youtube } from "@/data/learn";
import type { LocalizedProduct } from "@/data/products";
import type { Dictionary, Locale } from "@/i18n";
import { YouTubeIcon } from "./icons";
import { Lockup } from "./ui/Lockup";
import { StitchBand } from "./ui/StitchBand";

const linkBase = "inline-flex min-h-11 items-center gap-1.5 px-2.5 text-[15px]";
const footerLink = `${linkBase} text-body hover:text-ink`;

type Props = { lang: Locale; t: Dictionary; products: LocalizedProduct[] };

export function Footer({ lang, t, products }: Props) {
  // Static site: the year is set at build time and updates on the next deploy.
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-x-8 gap-y-6 px-6 py-10">
        <div className="flex flex-col gap-3">
          <Lockup variant={lang === "ar" ? "ar" : "bilingual"} height={30} />
          <p className="text-sm text-muted">
            <bdi>© {year} {site.name}</bdi> · {t.footer.founded}
          </p>
        </div>
        <nav aria-label={t.footer.navLabel} className="-mx-2.5 flex flex-wrap">
          {products
            .filter((p) => p.links.app)
            .map((p) => (
              <a key={p.slug} href={p.links.app} className={footerLink}>
                {p.name.replace(/^Aurynix /, "")}
              </a>
            ))}
          <a href={site.githubOrg} className={footerLink}>
            GitHub
          </a>
          <a href={youtube.channel} className={footerLink}>
            <YouTubeIcon className="size-4" />
            {t.footer.youtube}
          </a>
          <a href={`mailto:${site.email}`} className={footerLink}>
            {site.email}
          </a>
          <a href={site.portfolio} className={`${linkBase} font-semibold text-accent underline-offset-4 hover:underline`}>
            {t.footer.portfolio} <span aria-hidden>↗</span>
          </a>
        </nav>
      </div>
      <StitchBand />
    </footer>
  );
}
