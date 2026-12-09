import { site } from "@/data/site";
import { locales, type Dictionary, type Locale } from "@/i18n";
import { GitHubIcon } from "./icons";
import { MobileMenu, type MenuItem } from "./MobileMenu";
import { ThemeToggle } from "./ThemeToggle";
import { buttonClass } from "./ui/Button";
import { Lockup } from "./ui/Lockup";

const navLink =
  "inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-[15px] font-medium text-body hover:bg-sand hover:text-ink";

type Props = { lang: Locale; t: Dictionary };

export function Header({ lang, t }: Props) {
  const other = locales.find((l) => l !== lang)!;
  const h = t.header;

  // Saves the choice (see src/proxy.ts) and reloads the same URL in the other language.
  const language: MenuItem = {
    href: `/?lang=${other}`,
    label: h.language,
    lang: other,
    hrefLang: other,
    title: h.switchLanguage,
  };
  const items: MenuItem[] = [
    { href: "#products", label: h.products },
    { href: "#how", label: h.how },
    { href: "#learn", label: h.learn },
    { href: site.githubOrg, label: h.github },
    language,
  ];
  const contact = { href: `mailto:${site.email}`, label: h.contact };

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-bg">
      <nav aria-label={h.navLabel} className="relative mx-auto flex h-[72px] max-w-page items-center justify-between gap-4 px-6">
        <a href="#top" className="inline-flex min-h-11 items-center">
          <Lockup variant={lang === "ar" ? "ar" : "bilingual"} height={30} priority className="sm:hidden" />
          <Lockup variant={lang === "ar" ? "ar" : "bilingual"} height={34} priority className="max-sm:hidden" />
        </a>

        <div className="flex items-center gap-1 max-lg:hidden">
          {items.slice(0, 3).map((item) => (
            <a key={item.href} href={item.href} className={navLink}>
              {item.label}
            </a>
          ))}
          <a href={site.githubOrg} className={navLink}>
            <GitHubIcon className="size-[18px]" />
            {h.github}
          </a>
          <a
            href={language.href}
            lang={language.lang}
            hrefLang={language.hrefLang}
            title={language.title}
            className={navLink}
          >
            {language.label}
          </a>
          <ThemeToggle label={t.theme.label} />
          <a href={contact.href} className={buttonClass("ink", "ms-2")}>
            {contact.label}
          </a>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <ThemeToggle label={t.theme.label} />
          <MobileMenu items={items} contact={contact} openLabel={h.openMenu} closeLabel={h.closeMenu} />
        </div>
      </nav>
    </header>
  );
}
