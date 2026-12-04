/**
 * Evidence screenshots for docs/tsis/evidence/screenshots (Chromium only).
 * Not an assertion suite: each test only checks the page loaded in the right language.
 */
import path from "node:path";
import { expect, test, type Page } from "playwright/test";

type Locale = "kk" | "ru" | "en";
const OUT = path.resolve(process.cwd(), "docs/tsis/evidence/screenshots");
const PAGES: { path: string; name: string }[] = [
  { path: "/", name: "home" },
  { path: "/work", name: "work" },
  { path: "/work/qulture", name: "work-qulture" },
  { path: "/privacy", name: "privacy" },
];

test.skip(
  ({ browserName, isMobile }) => browserName !== "chromium" || isMobile,
  "Screenshots are taken once, in Chromium",
);

test.beforeEach(async ({ context }) => {
  await context.addInitScript(() => {
    try {
      localStorage.setItem("cookie-notice", "1");
    } catch {
      /* storage blocked */
    }
  });
});

/** Scroll through once so lazy images load, then come back to the top and settle. */
async function settle(page: Page) {
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(async () => {
    const step = window.innerHeight / 2;
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo({ top: y, behavior: "instant" as ScrollBehavior });
      await new Promise((r) => requestAnimationFrame(() => r(null)));
    }
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  });
  await page.waitForLoadState("networkidle");
  await page.waitForFunction(() =>
    [...document.images].every((img) => img.loading === "lazy" || img.complete),
  );
  if (await page.locator("#about").count()) {
    await expect(page.locator(".stage-copy > .copy").first()).toHaveAttribute(
      "data-state",
      "active",
    );
  }
}

for (const l of ["kk", "ru", "en"] as Locale[]) {
  for (const p of PAGES) {
    test(`EV screenshot ${p.name} ${l} 1440x900`, async ({ page, context, baseURL }) => {
      const { hostname } = new URL(baseURL ?? "https://koishybek.me");
      await context.addCookies([{ name: "lang", value: l, domain: hostname, path: "/" }]);
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(p.path);
      await expect(page.locator("html")).toHaveAttribute("lang", l);
      await settle(page);
      await page.screenshot({
        path: path.join(OUT, `${p.name}-${l}-desktop-1440x900.png`),
        fullPage: true,
      });
    });
  }
}

test("EV screenshot home kk 390x844", async ({ page, context, baseURL }) => {
  const { hostname } = new URL(baseURL ?? "https://koishybek.me");
  await context.addCookies([{ name: "lang", value: "kk", domain: hostname, path: "/" }]);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "kk");
  await settle(page);
  await page.screenshot({ path: path.join(OUT, "home-kk-mobile-390x844.png"), fullPage: true });
});
