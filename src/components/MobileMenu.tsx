"use client";

import { useEffect, useId, useState } from "react";

// The ☰ menu shown below the lg breakpoint. Closes on Escape and when a link is used.

export type MenuItem = { href: string; label: string; lang?: string; hrefLang?: string; title?: string };

type Props = { items: MenuItem[]; contact: MenuItem; openLabel: string; closeLabel: string };

export function MobileMenu({ items, contact, openLabel, closeLabel }: Props) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const label = open ? closeLabel : openLabel;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={label}
        title={label}
        className="inline-flex size-11 items-center justify-center rounded-full text-ink hover:bg-sand"
      >
        <svg viewBox="0 0 24 24" aria-hidden className="size-[22px]" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="square">
          {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
      </button>
      <div
        id={panelId}
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-line bg-surface px-6 pt-2 pb-6"
      >
        <ul className="flex flex-col">
          {items.map((item) => (
            <li key={item.href} className="border-b border-line last:border-b-0">
              <a
                href={item.href}
                lang={item.lang}
                hrefLang={item.hrefLang}
                title={item.title}
                onClick={() => setOpen(false)}
                className="flex min-h-13 items-center text-lead font-medium text-ink"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href={contact.href}
          onClick={() => setOpen(false)}
          className="mt-4 flex min-h-12 items-center justify-center rounded-full bg-ink px-5 font-semibold text-bg"
        >
          {contact.label}
        </a>
      </div>
    </>
  );
}
