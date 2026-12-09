"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect } from "react";
import { AutoThemeIcon, MoonIcon, SunIcon } from "./icons";
import { applyMode, DARK_QUERY, deviceTheme, readMode, saveMode, type ThemeMode } from "./theme";

// Three-mode theme button: auto (follows the device, live) → the opposite of what
// is shown → the other one → auto. The first click always changes the colours.
// Light/dark are saved in localStorage; auto clears the saved choice.
// The icon and the spoken name are chosen by CSS from <html data-theme-mode>,
// so the server-rendered button is already right and nothing changes on hydration.

type Labels = { title: string; auto: string; light: string; dark: string };

// Auto is the default when the attribute is missing; the others only show for their mode.
const showAuto = "[[data-theme-mode=light]_&]:hidden [[data-theme-mode=dark]_&]:hidden";
const showLight = "hidden [[data-theme-mode=light]_&]:block";
const showDark = "hidden [[data-theme-mode=dark]_&]:block";

function nextMode(mode: ThemeMode): ThemeMode {
  const device = deviceTheme();
  const other = device === "dark" ? "light" : "dark";
  if (mode === "auto") return other;
  if (mode === other) return device;
  return "auto";
}

export function ThemeToggle({ labels }: { labels: Labels }) {
  const pathname = usePathname();

  // Switching language in place re-renders <html> without the attributes that
  // the <head> script set, so put them back before the browser paints.
  useLayoutEffect(() => {
    if (!document.documentElement.dataset.themeMode) applyMode(readMode());
  }, [pathname]);

  useEffect(() => {
    const media = matchMedia(DARK_QUERY);
    // In auto, follow the device live.
    const onDeviceChange = () => {
      if (readMode() === "auto") applyMode("auto");
    };
    // Keep other open tabs in step.
    const onStorage = () => applyMode(readMode());
    media.addEventListener("change", onDeviceChange);
    window.addEventListener("storage", onStorage);
    return () => {
      media.removeEventListener("change", onDeviceChange);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const cycle = () => {
    const next = nextMode(readMode());
    saveMode(next);
    applyMode(next);
  };

  return (
    <button
      type="button"
      onClick={cycle}
      title={labels.title}
      className="inline-flex size-11 items-center justify-center rounded-full text-muted hover:bg-sand hover:text-ink"
    >
      <AutoThemeIcon className={`size-[19px] ${showAuto}`} />
      <SunIcon className={`size-[19px] ${showLight}`} />
      <MoonIcon className={`size-[19px] ${showDark}`} />
      {/* The button's name says the current mode; display:none removes the other two. */}
      <span className={`sr-only ${showAuto}`}>{labels.auto}</span>
      <span className={`sr-only ${showLight}`}>{labels.light}</span>
      <span className={`sr-only ${showDark}`}>{labels.dark}</span>
    </button>
  );
}
