import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useMatches,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import type { Locale } from "../lib/locale";
import { ui } from "../data/ui";
import { SITE_URL } from "../data/site";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { DiscussProvider } from "../components/discuss/DiscussProvider";
import { CookieNotice } from "../components/CookieNotice";

function NotFoundComponent() {
  const { locale } = Route.useRouteContext();
  const t = ui[locale];
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <img
          src="/heads/cowboy-sm.webp"
          alt=""
          className="mx-auto h-[132px] w-[130px] object-contain"
        />
        <h1 className="mt-4 text-[64px] leading-none tracking-[-0.04em]">404</h1>
        <h2 className="mt-4 text-[20px]">{t.notFound.title}</h2>
        <p className="mt-2 text-[15px] text-ink-2">{t.notFound.body}</p>
        <div className="mt-6">
          <Link to="/" className="chip-btn">
            {t.notFound.home}
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  const t = ui[Route.useRouteContext().locale].error;
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-[22px] tracking-[-0.015em]">{t.title}</h1>
        <p className="mt-2 text-[15px] text-ink-2">{t.body}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="chip-btn !bg-ink !text-white"
          >
            {t.retry}
          </button>
          <a href="/" className="chip-btn">
            {t.home}
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient; locale: Locale }>()({
  head: ({ match }) => {
    const m = ui[match.context.locale].meta;
    return {
      meta: [
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { name: "theme-color", content: "#ffffff" },
        { title: m.title },
        { name: "description", content: m.description },
        { name: "author", content: "Olzhas Koishybek" },
        { property: "og:site_name", content: "Olzhas Koishybek" },
        { property: "og:locale", content: m.ogLocale },
        { property: "og:title", content: m.title },
        { property: "og:description", content: m.description },
        { property: "og:type", content: "website" },
        { property: "og:image", content: `${SITE_URL}/og.jpg` },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { property: "og:image:alt", content: m.ogAlt },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: m.title },
        { name: "twitter:description", content: m.description },
        { name: "twitter:image", content: `${SITE_URL}/og.jpg` },
      ],
      links: [
        {
          rel: "stylesheet",
          href: appCss,
        },
        { rel: "icon", href: "/favicon.png", type: "image/png", sizes: "64x64" },
        { rel: "alternate icon", href: "/favicon.ico", type: "image/x-icon" },
        { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
        // Fonts are self-hosted (see scripts/fetch-fonts.mjs) so first paint does
        // not wait on a third party. One variable Onest file per script covers
        // both weights; the latin one is needed on every page.
        {
          rel: "preload",
          as: "font",
          type: "font/woff2",
          href: "/fonts/onest-normal-400_500-latin.woff2",
          crossOrigin: "anonymous",
        },
      ],
    };
  },
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  const { locale } = Route.useRouteContext();
  // /automation is written in Russian only, so its <html lang> stays ru for every visitor.
  const russianOnly = useMatches({ select: (m) => m.some((x) => x.routeId === "/automation") });
  return (
    <html lang={russianOnly ? "ru" : locale}>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <DiscussProvider>
        <Outlet />
        <CookieNotice />
      </DiscussProvider>
    </QueryClientProvider>
  );
}
