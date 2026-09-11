import { useRouteContext } from "@tanstack/react-router";

import { ui } from "@/data/ui";
import type { Locale } from "@/lib/locale";

/**
 * The reader's locale and the matching copy. The locale is decided once in
 * router context, so every component here agrees with what the server rendered.
 */
export function useT(): { t: (typeof ui)[Locale]; locale: Locale } {
  const { locale } = useRouteContext({ from: "__root__" });
  return { t: ui[locale], locale };
}
