// Shared by the <head> script (server) and ThemeToggle (client).

export type Theme = "light" | "dark";

export const THEME_KEY = "theme";
export const DARK_QUERY = "(prefers-color-scheme: dark)";

/**
 * Runs in <head> before the page paints, so there is no flash of the wrong theme:
 * a saved "light"/"dark" choice wins, otherwise the device setting decides.
 * Keep it in sync with the helpers below.
 */
export const themeScript = `(function(){var d=document.documentElement;try{var m=localStorage.getItem("${THEME_KEY}");d.dataset.theme=m==="dark"||(m!=="light"&&matchMedia("${DARK_QUERY}").matches)?"dark":"light"}catch(e){d.dataset.theme="light"}})()`;

export function readSavedTheme(): Theme | null {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    return saved === "light" || saved === "dark" ? saved : null;
  } catch {
    return null;
  }
}

export function saveTheme(theme: Theme) {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Storage blocked (private mode): the choice still applies until the page is closed.
  }
}

export function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
}
