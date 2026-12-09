// Theme helpers for ThemeToggle (client).

export type Theme = "light" | "dark";
/** "auto" follows the device setting; "light"/"dark" are saved choices. */
export type ThemeMode = Theme | "auto";

export const THEME_KEY = "theme";
export const DARK_QUERY = "(prefers-color-scheme: dark)";

// The <head> script that sets these attributes before paint comes from the brand
// kit (themeScript in @aurynix/brand). These helpers must match it: localStorage key
// "theme", values "light"/"dark", anything else means "auto".

export function readMode(): ThemeMode {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    return saved === "light" || saved === "dark" ? saved : "auto";
  } catch {
    return "auto";
  }
}

export function saveMode(mode: ThemeMode) {
  try {
    if (mode === "auto") localStorage.removeItem(THEME_KEY);
    else localStorage.setItem(THEME_KEY, mode);
  } catch {
    // Storage blocked (private mode): the choice still applies until the page is closed.
  }
}

export function deviceTheme(): Theme {
  return matchMedia(DARK_QUERY).matches ? "dark" : "light";
}

export function applyMode(mode: ThemeMode) {
  const root = document.documentElement;
  root.dataset.themeMode = mode;
  root.dataset.theme = mode === "auto" ? deviceTheme() : mode;
}
