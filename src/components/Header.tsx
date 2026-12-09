import { site } from "@/data/site";
import { defaultLocale, localePath, locales, type Dictionary, type Locale } from "@/i18n";
import { GitHubIcon } from "./icons";
import { LanguageLink } from "./LanguageLink";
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
  // To English, go through /?lang=en so the saved Arabic choice is replaced first;
  // otherwise "/" would send the visitor straight back to /ar.
  const languageHref = other === defaultLocale ? `/?lang=${other}` : localePath(other);
  const language = (
    <LanguageLink href={languageHref} path={localePath(other)} hrefLang={other} label={h.switchLanguage} />
  );

  const items: MenuItem[] = [
    { href: "#products", label: h.products },
    { href: "#how", label: h.how },
    { href: "#learn", label: h.learn },
    { href: site.githubOrg, label: h.github },
  ];
  const contact = { href: `mailto:${site.email}`, label: h.contact };

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-bg">
      <nav aria-label={h.navLabel} className="relative mx-auto flex h-[72px] max-w-page items-center justify-between gap-4 px-6">
        <a href="#top" className="inline-flex min-h-11 items-center">
          <Lockup variant={lang} height={38} priority className="sm:hidden" />
          <Lockup variant={lang} height={42} priority className="max-sm:hidden" />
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
          {language}
          <ThemeToggle label={t.theme.label} />
          <a href={contact.href} className={buttonClass("ink", "ms-2")}>
            {contact.label}
          </a>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          {language}
          <ThemeToggle label={t.theme.label} />
          <MobileMenu items={items} contact={contact} openLabel={h.openMenu} closeLabel={h.closeMenu} />
        </div>
      </nav>
    </header>
  );
}
