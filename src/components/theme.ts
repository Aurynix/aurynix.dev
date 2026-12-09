// Shared by the <head> script (server) and ThemeToggle (client).

export type Theme = "light" | "dark";
/** "auto" follows the device setting; "light"/"dark" are saved choices. */
export type ThemeMode = Theme | "auto";

export const THEME_KEY = "theme";
export const DARK_QUERY = "(prefers-color-scheme: dark)";

/**
 * Runs in <head> before the page paints, so there is no flash of the wrong theme.
 * Sets <html data-theme> (what is shown) and <html data-theme-mode> (what the
 * button shows): a saved "light"/"dark" choice wins, otherwise "auto" and the
 * device setting decides. Keep it in sync with the helpers below.
 */
export const themeScript = `(function(){var d=document.documentElement;try{var m=localStorage.getItem("${THEME_KEY}");if(m!=="light"&&m!=="dark")m="auto";d.dataset.themeMode=m;d.dataset.theme=m==="dark"||(m==="auto"&&matchMedia("${DARK_QUERY}").matches)?"dark":"light"}catch(e){d.dataset.themeMode="auto";d.dataset.theme="light"}})()`;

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
