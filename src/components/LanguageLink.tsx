"use client";

import { useRouter } from "next/navigation";
import type { MouseEvent } from "react";
import { LOCALE_COOKIE, type Locale } from "@/i18n/config";
import { GlobeIcon } from "./icons";

// Globe button: switches to the other language in place, without reloading the
// page (theme, fonts and scripts stay as they are). Both pages share their
// section ids, so the section being read is added as #id and the other
// language opens at the same place. Without JavaScript it is a plain link.

const SECTIONS = "main section[id], main [id^='product-']";
const ONE_YEAR = 60 * 60 * 24 * 365;

function currentSection(): string | null {
  if (window.scrollY < 80) return null;
  const line = window.innerHeight / 3;
  let id: string | null = null;
  for (const el of document.querySelectorAll<HTMLElement>(SECTIONS)) {
    if (el.getBoundingClientRect().top <= line) id = el.id;
  }
  return id;
}

type Props = {
  /** Link without JavaScript, e.g. "/ar" or "/?lang=en". */
  href: string;
  /** Public path of the other language's page: "/" or "/ar". */
  path: string;
  hrefLang: Locale;
  label: string;
};

export function LanguageLink({ href, path, hrefLang, label }: Props) {
  const router = useRouter();

  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    // Let the browser handle new-tab and other modified clicks.
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    // Save the choice first, so the proxy serves this language at "/" (see src/proxy.ts).
    // No prefetch on hover: it would ask for "/" while the old choice is still
    // saved, get "go to /ar", and the click would then go nowhere.
    document.cookie = `${LOCALE_COOKIE}=${hrefLang}; path=/; max-age=${ONE_YEAR}; samesite=lax`;
    const id = currentSection();
    router.push(id ? `${path}#${id}` : path);
  };

  return (
    <a
      href={href}
      hrefLang={hrefLang}
      onClick={onClick}
      aria-label={label}
      title={label}
      className="inline-flex size-11 items-center justify-center rounded-full text-muted hover:bg-sand hover:text-ink"
    >
      <GlobeIcon className="size-5" />
    </a>
  );
}
