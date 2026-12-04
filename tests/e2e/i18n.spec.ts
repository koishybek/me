/**
 * Language behaviour on the deployed site: switching, defaults from
 * Accept-Language, Kazakh text and encoding, 404s, and the "no phone number" rule.
 * Expected UI strings come from the site's own dictionary (read-only import).
 */
import { expect, test, type BrowserContext, type Page } from "playwright/test";
import { ui } from "../../src/data/ui";
import { privacy } from "../../src/data/privacy";

type Locale = "kk" | "ru" | "en";
const LOCALES: Locale[] = ["kk", "ru", "en"];
const MAIN_PAGES = ["/", "/work", "/work/qulture", "/guestbook", "/privacy"] as const;

// Accessible names: the visible code first, then the full name (WCAG 2.5.3 label in name).
const LANG_BUTTON: Record<Locale, string> = {
  kk: "KZ — Қазақша",
  ru: "RU — Русский",
  en: "EN — English",
};

/** The title each page should carry in each language; null where the site has no dictionary entry. */
const expectedTitle = (path: string, l: Locale): string | null => {
  const m = ui[l].meta;
  if (path === "/") return m.title;
  if (path === "/work") return m.workTitle;
  if (path === "/guestbook") return m.guestbookTitle;
  if (path === "/privacy") return `${privacy[l].title} — Olzhas Koishybek`;
  return null;
};

async function setLang(context: BrowserContext, baseURL: string | undefined, l: Locale) {
  const { hostname } = new URL(baseURL ?? "https://koishybek.me");
  await context.addCookies([{ name: "lang", value: l, domain: hostname, path: "/" }]);
}

async function waitHydrated(page: Page) {
  await page.waitForFunction(() =>
    [...document.querySelectorAll("a,button")].some((el) =>
      Object.keys(el).some((k) => k.startsWith("__reactProps")),
    ),
  );
}

test.beforeEach(async ({ context }) => {
  await context.addInitScript(() => {
    try {
      localStorage.setItem("cookie-notice", "1");
    } catch {
      /* storage blocked */
    }
  });
});

test.describe("T-01 language switch on every main page", () => {
  for (const path of MAIN_PAGES) {
    test(`T-01 switch kk → ru → en on ${path}`, async ({ page, baseURL }) => {
      await page.goto(path);
      await waitHydrated(page);
      const startUrl = page.url();
      const titles: Record<string, string> = {};

      for (const l of LOCALES) {
        const button = page.getByRole("button", { name: LANG_BUTTON[l], exact: true });
        // The click sets the cookie and reloads; retry only if it landed before hydration.
        await expect(async () => {
          await button.click();
          await expect(page.locator("html")).toHaveAttribute("lang", l, { timeout: 4_000 });
        }).toPass({ timeout: 25_000 });
        await waitHydrated(page);
        await expect(
          page.getByRole("button", { name: LANG_BUTTON[l], exact: true }),
        ).toHaveAttribute("aria-pressed", "true");
        expect(page.url(), "URL must not change when switching language").toBe(startUrl);
        const cookies = await page.context().cookies(baseURL);
        expect(cookies.find((c) => c.name === "lang")?.value).toBe(l);

        // A case page is titled by the project's proper name, which is not translated;
        // there the localized metadata is the description.
        titles[l] = path.startsWith("/work/")
          ? ((await page.locator('meta[name="description"]').getAttribute("content")) ?? "")
          : await page.title();
        const want = expectedTitle(path, l);
        if (want && !path.startsWith("/work/"))
          expect(titles[l], `title of ${path} in ${l}`).toBe(want);
      }

      const distinct = new Set(Object.values(titles));
      expect(
        distinct.size,
        `title (or, on case pages, description) should change with the language on ${path}; got ${JSON.stringify(titles)}`,
      ).toBe(3);
    });
  }
});

test.describe("T-02 default language from Accept-Language", () => {
  const cases: { header: string; locale: string; want: Locale }[] = [
    { header: "kk-KZ,kk;q=0.9", locale: "kk-KZ", want: "kk" },
    { header: "ru-RU,ru;q=0.9", locale: "ru-RU", want: "ru" },
    { header: "en-US,en;q=0.9", locale: "en-US", want: "en" },
  ];
  for (const c of cases) {
    test.describe(`${c.header}`, () => {
      test.use({ locale: c.locale, extraHTTPHeaders: { "Accept-Language": c.header } });
      test(`T-02 Accept-Language ${c.locale} → ${c.want}`, async ({ page, context }) => {
        expect((await context.cookies()).some((x) => x.name === "lang")).toBe(false);
        for (const path of ["/", "/privacy"]) {
          await page.goto(path);
          await expect(page.locator("html")).toHaveAttribute("lang", c.want);
          await expect(page).toHaveTitle(expectedTitle(path, c.want)!);
          await expect(
            page.getByRole("button", { name: LANG_BUTTON[c.want], exact: true }),
          ).toHaveAttribute("aria-pressed", "true");
        }
      });
    });
  }
});

test.describe("T-03 Kazakh characters and UTF-8", () => {
  test("T-03 Content-Type charset=utf-8 on every main page (kk)", async ({ request }) => {
    for (const path of MAIN_PAGES) {
      const res = await request.get(path, { headers: { Cookie: "lang=kk" } });
      expect(res.status(), path).toBe(200);
      expect(res.headers()["content-type"], path).toMatch(/text\/html;\s*charset=utf-8/i);
      const html = await res.text();
      expect(html, `${path} declares <meta charset>`).toMatch(/<meta charset="utf-8"/i);
      expect(html, `${path} has <html lang="kk">`).toContain('<html lang="kk"');
    }
  });

  for (const path of ["/", "/privacy"]) {
    test(`T-03 Kazakh letters render on ${path}`, async ({ page, context, baseURL }) => {
      await setLang(context, baseURL, "kk");
      await page.goto(path);
      await expect(page.locator("html")).toHaveAttribute("lang", "kk");
      const text = await page.locator("body").innerText();
      for (const ch of ["ә", "ғ", "қ", "ң", "ө", "ұ", "ү", "і"]) {
        expect(text, `"${ch}" on ${path}`).toContain(ch);
      }
      // Mojibake markers: replacement char or UTF-8 read as Latin-1.
      expect(text).not.toMatch(/�|Ã|Ð[\u0080-¿]/);
    });
  }

  test("T-03 privacy heading in Kazakh", async ({ page, context, baseURL }) => {
    await setLang(context, baseURL, "kk");
    await page.goto("/privacy");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Құпиялылық саясаты");
  });
});

test.describe("T-07 no phone number anywhere", () => {
  test.skip(
    ({ browserName, isMobile }) => browserName !== "chromium" || isMobile,
    "Server HTML does not depend on the browser; checked once.",
  );
  const PHONE = [/\+7[\s\-()]*7\d\d/, /\+7\s?777/, /wa\.me/i, /tel:/i, /whatsapp\.com\/send/i];

  for (const l of LOCALES) {
    test(`T-07 no phone in HTML of main pages (${l})`, async ({
      request,
      page,
      context,
      baseURL,
    }) => {
      for (const path of [...MAIN_PAGES, "/work/metrix-montazh"]) {
        const html = await (await request.get(path, { headers: { Cookie: `lang=${l}` } })).text();
        for (const re of PHONE)
          expect(html, `${re} in server HTML of ${path} (${l})`).not.toMatch(re);
      }
      // Also the DOM after hydration, in case the client adds something.
      await setLang(context, baseURL, l);
      for (const path of MAIN_PAGES) {
        await page.goto(path);
        await waitHydrated(page);
        const dom = await page.content();
        for (const re of PHONE) expect(dom, `${re} in DOM of ${path} (${l})`).not.toMatch(re);
      }
    });
  }
});

test.describe("T-12 unknown URL → 404", () => {
  for (const l of LOCALES) {
    test(`T-12 404 page with home link (${l})`, async ({ page, context, baseURL, request }) => {
      const path = `/e2e-no-such-page-${l}`;
      const api = await request.get(path, { headers: { Cookie: `lang=${l}` } });
      expect(api.status()).toBe(404);

      await setLang(context, baseURL, l);
      const res = await page.goto(path);
      expect(res?.status()).toBe(404);
      await expect(page.locator("html")).toHaveAttribute("lang", l);
      await expect(page.getByRole("heading", { name: "404" })).toBeVisible();
      await expect(page.getByText(ui[l].notFound.title)).toBeVisible();
      const home = page.getByRole("link", { name: ui[l].notFound.home, exact: true });
      await expect(home).toBeVisible();
      await expect(home).toHaveAttribute("href", "/");
      await waitHydrated(page);
      await home.click();
      await expect(page).toHaveURL(new URL("/", baseURL).href);
      await expect(page.locator("#about")).toBeAttached();
    });
  }
});
