/**
 * Language follows the reader's device — there is no switcher.
 *
 * On the server we read Accept-Language so the first paint is already in the
 * right language; on the client we read navigator.language, which is what the
 * browser is actually set to. Anything that looks Russian gets Russian; every
 * other reader gets English.
 */
import { createIsomorphicFn } from "@tanstack/react-start";
import { getRequestHeader } from "@tanstack/react-start/server";

export const LOCALES = ["en", "ru"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

/** Languages whose speakers should get the Russian copy. */
const RUSSIAN_TAGS = ["ru", "kk", "be", "uk", "ky", "uz", "tg", "az", "hy"];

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
    if (RUSSIAN_TAGS.includes(base)) return "ru";
    if (base === "en") return "en";
  }
  return DEFAULT_LOCALE;
}

/**
 * Resolve the reader's locale on either side of the render.
 * Kept isomorphic so the server and the first client render agree and React
 * does not have to patch the whole page after hydration.
 */
export const detectLocale = createIsomorphicFn()
  .server((): Locale => pickLocale(getRequestHeader("accept-language")))
  .client((): Locale => {
    const nav = typeof navigator === "undefined" ? undefined : navigator;
    const tags = nav?.languages?.length ? nav.languages.join(",") : nav?.language;
    return pickLocale(tags);
  });
