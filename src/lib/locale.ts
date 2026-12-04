/**
 * Language follows the reader's device unless they pick one in the header.
 *
 * On the server we read the `lang` cookie, then Accept-Language, so the first
 * paint is already in the right language; on the client the same cookie, then
 * navigator.language. Kazakh gets Kazakh, anything else from the region gets
 * Russian, every other reader gets English.
 */
import { createIsomorphicFn } from "@tanstack/react-start";
import { getRequestHeader } from "@tanstack/react-start/server";

export const LOCALES = ["kk", "ru", "en"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

const COOKIE = "lang";

/** Languages whose speakers should get the Russian copy (Kazakh has its own). */
const RUSSIAN_TAGS = ["ru", "be", "uk", "ky", "uz", "tg", "az", "hy"];

/**
 * Pick a locale from an Accept-Language value or a single browser tag.
 * Weighted entries are honoured, so "en;q=0.4,ru;q=0.9" resolves to Russian.
 */
export function pickLocale(header: string | undefined | null): Locale {
  if (!header) return DEFAULT_LOCALE;

  const ranked = header
    .split(",")
    .map((part) => {
      const [rawTag = "", ...params] = part.trim().split(";");
      const weight = params.find((p) => p.trim().startsWith("q="));
      const parsed = weight ? Number.parseFloat(weight.split("=")[1] ?? "") : 1;
      return { tag: rawTag.trim().toLowerCase(), q: Number.isFinite(parsed) ? parsed : 0 };
    })
    .filter((entry) => entry.tag && entry.q > 0)
    .sort((a, b) => b.q - a.q);

  for (const entry of ranked) {
    const base = entry.tag.split("-")[0] ?? "";
    if (base === "kk") return "kk";
    if (RUSSIAN_TAGS.includes(base)) return "ru";
    if (base === "en") return "en";
  }
  return DEFAULT_LOCALE;
}

/** The locale saved by the header switch, if there is one. */
export function localeFromCookie(cookie: string | undefined | null): Locale | null {
  const match = cookie?.match(/(?:^|;\s*)lang=(kk|en|ru)(?:;|$)/);
  return match ? (match[1] as Locale) : null;
}

/** Remember an explicit choice for a year, then reload so the server renders it. */
export function chooseLocale(locale: Locale) {
  document.cookie = `${COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`;
  window.location.reload();
}

/**
 * Resolve the reader's locale on either side of the render.
 * Kept isomorphic so the server and the first client render agree and React
 * does not have to patch the whole page after hydration.
 */
export const detectLocale = createIsomorphicFn()
  .server(
    (): Locale =>
      localeFromCookie(getRequestHeader("cookie")) ??
      pickLocale(getRequestHeader("accept-language")),
  )
  .client((): Locale => {
    // The server has already decided and written it on <html lang>. Agreeing
    // with it matters more than re-deriving it: Accept-Language and
    // navigator.language can disagree, and then hydration would not match.
    const rendered = typeof document === "undefined" ? "" : document.documentElement.lang;
    if ((LOCALES as readonly string[]).includes(rendered)) return rendered as Locale;
    const saved = localeFromCookie(typeof document === "undefined" ? null : document.cookie);
    if (saved) return saved;
    const nav = typeof navigator === "undefined" ? undefined : navigator;
    const tags = nav?.languages?.length ? nav.languages.join(",") : nav?.language;
    return pickLocale(tags);
  });
