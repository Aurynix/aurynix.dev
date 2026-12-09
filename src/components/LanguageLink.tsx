"use client";

import type { MouseEvent } from "react";
import type { Locale } from "@/i18n/config";
import { GlobeIcon } from "./icons";

// Globe button: opens the same page in the other language. Both pages share
// their section ids, so on click the section being read is added as #id and
// the other language opens at the same place instead of at the top.

const SECTIONS = "main section[id], main [id^='product-']";

function currentSection(): string | null {
  if (window.scrollY < 80) return null;
  const line = window.innerHeight / 3;
  let id: string | null = null;
  for (const el of document.querySelectorAll<HTMLElement>(SECTIONS)) {
    if (el.getBoundingClientRect().top <= line) id = el.id;
  }
  return id;
}

type Props = { href: string; hrefLang: Locale; label: string };

export function LanguageLink({ href, hrefLang, label }: Props) {
  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    const id = currentSection();
    if (id) e.currentTarget.href = `${href}#${id}`;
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
