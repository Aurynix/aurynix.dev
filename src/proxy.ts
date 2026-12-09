import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale, LOCALE_COOKIE, localePath, type Locale } from "@/i18n/config";

// URLs: English at "/", Arabic at "/ar". Both are static pages (built as /en and
// /ar); this proxy maps "/" to the English build, remembers the visitor's
// choice in a cookie, and sends returning or Arabic-preferring visitors of "/"
// to "/ar".

const ONE_YEAR = 60 * 60 * 24 * 365;
const remember = (response: NextResponse, locale: Locale) => {
  response.cookies.set(LOCALE_COOKIE, locale, { path: "/", maxAge: ONE_YEAR, sameSite: "lax" });
  return response;
};

/** Saved choice first, then the browser's language preferences, then English. */
function pickLocale(request: NextRequest): Locale {
  const saved = request.cookies.get(LOCALE_COOKIE)?.value;
  if (isLocale(saved)) return saved;

  const prefs = (request.headers.get("accept-language") ?? "")
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().split(";");
      const q = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
      return { lang: tag.toLowerCase().split("-")[0], q: q ? Number(q.slice(2)) : 1 };
    })
    .filter((p) => p.lang && p.q > 0)
    .sort((a, b) => b.q - a.q);

  const match = prefs.find((p) => isLocale(p.lang));
  return match ? (match.lang as Locale) : defaultLocale;
}

export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const [, first, second] = url.pathname.split("/");

  // Language button on the Arabic page: /?lang=en saves the choice, then goes to
  // that language's page. (The browser keeps any #section through the redirect.)
  if (url.searchParams.has("lang")) {
    const requested = url.searchParams.get("lang") ?? undefined;
    url.searchParams.delete("lang");
    if (isLocale(requested)) url.pathname = localePath(requested);
    const response = NextResponse.redirect(url, 303);
    return isLocale(requested) ? remember(response, requested) : response;
  }

  // Link-preview images are per language and live at /en/… and /ar/…: serve them
  // as they are. Crawlers don't keep cookies, so a redirect would lose the language.
  if (isLocale(first) && (second === "opengraph-image" || second === "twitter-image")) {
    return NextResponse.next();
  }

  // /en is the English build's internal path; its public address is "/".
  if (first === defaultLocale) {
    url.pathname = url.pathname.slice(first.length + 1) || "/";
    return remember(NextResponse.redirect(url, 308), defaultLocale);
  }

  // /ar (and any other non-default language): serve it and remember the choice.
  if (isLocale(first)) {
    return remember(NextResponse.next(), first);
  }

  // "/": a saved or preferred other language goes to its own page. Temporary
  // redirect, so "/" itself stays the English page for search engines.
  // In-app navigations (the language button) ask for "/" on purpose, so they
  // always get English; only full page loads are redirected.
  const inApp = request.headers.has("rsc") || request.headers.has("next-router-prefetch");
  const locale = pickLocale(request);
  if (locale !== defaultLocale && !inApp) {
    url.pathname = localePath(locale) + (url.pathname === "/" ? "" : url.pathname);
    const response = NextResponse.redirect(url, 307);
    response.headers.set("Vary", "Accept-Language, Cookie");
    return response;
  }

  url.pathname = `/${defaultLocale}${url.pathname === "/" ? "" : url.pathname}`;
  const response = NextResponse.rewrite(url);
  // "/" redirects some visitors and not others; caches must keep them apart.
  response.headers.set("Vary", "Accept-Language, Cookie");
  return response;
}

export const config = {
  // Skip Next internals, API routes and any file with an extension (images, robots.txt, sitemap.xml).
  matcher: ["/((?!_next|api/|.*\\..*).*)"],
};
