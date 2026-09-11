import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";
import { detectLocale, type Locale } from "./lib/locale";

export const getRouter = () => {
  const queryClient = new QueryClient();
  // Resolved once here: on the server from Accept-Language, on the client from
  // navigator.language. Both sides agree, so hydration does not repaint the page.
  const locale: Locale = detectLocale();

  const router = createRouter({
    routeTree,
    context: { queryClient, locale },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
  });

  return router;
};
