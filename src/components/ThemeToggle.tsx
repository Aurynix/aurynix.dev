"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect } from "react";
import { MoonIcon, SunIcon } from "./icons";
import { applyTheme, DARK_QUERY, readSavedTheme, saveTheme, type Theme } from "./theme";

// Two-state light/dark button. Until the first click the device setting decides
// (and is followed live); after a click the choice is saved in localStorage.
// The icon is chosen by CSS from <html data-theme>, so the server-rendered
// button is already right and nothing changes on hydration.

export function ThemeToggle({ label }: { label: string }) {
  const pathname = usePathname();

  // Switching language in place re-renders <html> without the data-theme that
  // the <head> script set, so put it back before the browser paints.
  useLayoutEffect(() => {
    const root = document.documentElement;
    if (!root.dataset.theme) applyTheme(readSavedTheme() ?? (matchMedia(DARK_QUERY).matches ? "dark" : "light"));
  }, [pathname]);

  useEffect(() => {
    const media = matchMedia(DARK_QUERY);
    // Follow the device while the visitor hasn't chosen.
    const onDeviceChange = () => {
      if (!readSavedTheme()) applyTheme(media.matches ? "dark" : "light");
    };
    // Keep other open tabs in step.
    const onStorage = () => {
      const saved = readSavedTheme();
      applyTheme(saved ?? (media.matches ? "dark" : "light"));
    };
    media.addEventListener("change", onDeviceChange);
    window.addEventListener("storage", onStorage);
    return () => {
      media.removeEventListener("change", onDeviceChange);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const toggle = () => {
    const next: Theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    saveTheme(next);
    applyTheme(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className="inline-flex size-11 items-center justify-center rounded-full text-muted hover:bg-sand hover:text-ink"
    >
      <MoonIcon className="size-[19px] dark:hidden" />
      <SunIcon className="hidden size-[19px] dark:block" />
    </button>
  );
}
