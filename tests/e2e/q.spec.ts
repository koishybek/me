/**
 * /q — the landing page of Q: three languages, layout from 360×640 to 1920×1080,
 * and the waitlist form (the Convex endpoint is mocked, nothing reaches the real list).
 */
import { expect, test, type BrowserContext, type Page } from "playwright/test";
import { qCopy, Q_WAITLIST_URL } from "../../src/data/q";

type Locale = "kk" | "ru" | "en";
const LOCALES: Locale[] = ["kk", "ru", "en"];
const norm = (s: string) => s.replace(/\u00a0/g, " ");

async function waitHydrated(page: Page) {
  await page.waitForFunction(() =>
    [...document.querySelectorAll("a,button")].some((el) =>
      Object.keys(el).some((k) => k.startsWith("__reactProps")),
    ),
  );
}

async function setLang(context: BrowserContext, baseURL: string | undefined, l: Locale) {
  const { hostname } = new URL(baseURL ?? "https://koishybek.me");
  await context.addCookies([{ name: "lang", value: l, domain: hostname, path: "/" }]);
}

for (const l of LOCALES) {
  test(`/q renders in ${l}`, async ({ page, context, baseURL }) => {
    await setLang(context, baseURL, l);
    await page.goto("/q");
    await expect(page.locator("html")).toHaveAttribute("lang", l);
    expect(norm((await page.locator("h1").textContent()) ?? "")).toBe(norm(qCopy[l].hero.title));
    await expect(page).toHaveTitle(qCopy[l].meta.title);
    await expect(page.getByRole("heading", { name: qCopy[l].honest.title })).toBeVisible();
  });
}

for (const [w, h] of [
  [360, 640],
  [390, 844],
  [768, 1024],
  [1920, 1080],
] as const) {
  test(`/q has no horizontal scroll and a visible action at ${w}×${h}`, async ({
    page,
    context,
    baseURL,
  }) => {
    await setLang(context, baseURL, "ru");
    await page.setViewportSize({ width: w, height: h });
    await page.goto("/q");
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
    const join = page.getByRole("link", { name: qCopy.ru.nav.join });
    await expect(join).toBeInViewport();
  });
}

test("/q waitlist sends email, role and language", async ({ page, context, baseURL }) => {
  await setLang(context, baseURL, "en");
  let body: Record<string, unknown> | null = null;
  await page.route(Q_WAITLIST_URL, async (route) => {
    body = route.request().postDataJSON() as Record<string, unknown>;
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ ok: true, already: false }),
    });
  });
  await page.goto("/q");
  await waitHydrated(page);
  const form = page.locator("form").first();
  await form.getByText(qCopy.en.form.roles.sales).click();
  await form.getByLabel(qCopy.en.form.email).fill("tester@example.com");
  await form.getByRole("button", { name: qCopy.en.form.submit }).click();
  await expect(form.getByRole("status")).toHaveText(qCopy.en.form.done);
  expect(body).toMatchObject({
    email: "tester@example.com",
    role: "sales",
    locale: "en",
    website: "",
  });
});

test("/q has no phone links", async ({ page }) => {
  await page.goto("/q");
  const html = await page.content();
  expect(html).not.toMatch(/tel:|wa\.me/);
});
