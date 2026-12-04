/**
 * Accessibility (axe, alt text, dialogs and focus) and the KBTU experience sheet.
 */
import AxeBuilder from "@axe-core/playwright";
import { expect, test, type BrowserContext, type Page } from "playwright/test";
import { ui } from "../../src/data/ui";
import { timeline } from "../../src/data/timeline";

type Locale = "kk" | "ru" | "en";
const MAIN_PAGES = ["/", "/work", "/work/qulture", "/guestbook", "/privacy"];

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

/** Jump the page to a stage step (0 = about, then one per chapter). */
async function scrollToStep(page: Page, n: number) {
  await page.evaluate((step) => {
    const stage = document.getElementById("about")!;
    const probe = stage.querySelector<HTMLElement>(".stage-probe");
    const stepH = probe?.offsetHeight || window.innerHeight;
    const top = window.scrollY + stage.getBoundingClientRect().top + step * stepH;
    window.scrollTo({ top, behavior: "instant" as ScrollBehavior });
  }, n);
}

test.beforeEach(async ({ context }) => {
  await context.addInitScript(() => {
    try {
      localStorage.setItem("cookie-notice", "1");
    } catch {
      /* storage blocked */
    }
  });
  await context.route(/^https?:\/\/t\.me\//, (r) =>
    r.fulfill({
      status: 200,
      contentType: "text/html",
      body: "<title>t.me blocked by e2e</title>",
    }),
  );
});

test.describe("T-11 accessibility", () => {
  for (const path of MAIN_PAGES) {
    test(`T-11 axe scan ${path} (kk)`, async ({ page, context, baseURL }, info) => {
      test.skip(info.project.name !== "chromium", "axe rules are engine-independent; scanned once");
      await setLang(context, baseURL, "kk");
      await page.goto(path);
      await waitHydrated(page);
      await page.evaluate(() => document.fonts.ready);
      await page.waitForLoadState("networkidle");
      const results = await new AxeBuilder({ page }).analyze();
      const summary = results.violations.map((v) => ({
        id: v.id,
        impact: v.impact,
        nodes: v.nodes.length,
        help: v.help,
        targets: v.nodes.slice(0, 5).map((n) => n.target.join(" ")),
      }));
      console.log(
        `[T-11 axe] ${path} (kk): ${summary.length} violation(s) ${JSON.stringify(summary)}`,
      );
      await info.attach(`axe-${path.replace(/\W+/g, "_") || "home"}.json`, {
        body: JSON.stringify(results.violations, null, 2),
        contentType: "application/json",
      });
      const blocking = summary.filter((v) => v.impact === "critical" || v.impact === "serious");
      expect(blocking, `critical/serious axe violations on ${path}`).toEqual([]);
    });
  }

  test("T-11 every <img> has an alt attribute", async ({ page, context, baseURL }) => {
    await setLang(context, baseURL, "kk");
    const missing: string[] = [];
    for (const path of MAIN_PAGES) {
      await page.goto(path);
      await waitHydrated(page);
      const srcs = await page.$$eval("img:not([alt])", (imgs) =>
        imgs.map((i) => i.getAttribute("src") ?? "?"),
      );
      missing.push(...srcs.map((s) => `${path}: ${s}`));
    }
    expect(missing).toEqual([]);
  });

  test("T-11 discuss dialog closes with Escape and returns focus", async ({
    page,
    context,
    baseURL,
  }) => {
    await setLang(context, baseURL, "kk");
    await page.goto("/");
    await waitHydrated(page);
    const t = ui.kk;
    const opener = page.getByRole("button", { name: t.stage.getInTouch });
    await opener.focus();
    await page.keyboard.press("Enter");
    const dialog = page.getByRole("dialog", { name: t.discuss.title });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAttribute("aria-modal", "true");
    // Focus moves into the sheet (first field) once it has landed.
    await expect(dialog.getByRole("textbox", { name: t.discuss.company })).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(opener).toBeFocused();
  });

  test("T-11 experience sheet closes with Escape and returns focus", async ({
    page,
    context,
    baseURL,
  }) => {
    await setLang(context, baseURL, "kk");
    await page.goto("/");
    await waitHydrated(page);
    await scrollToStep(page, 1);
    const copy = page.locator(".stage-copy > .copy").nth(1);
    await expect(copy).toHaveAttribute("data-state", "active");
    const details = copy.getByRole("button", { name: ui.kk.stage.details });
    await details.focus();
    await page.keyboard.press("Enter");
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("button", { name: ui.kk.stage.close })).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(details).toBeFocused();
  });
});

test.describe("T-14 KBTU details", () => {
  const kbtu = timeline.find((item) => item.id === "kbtu")!;

  for (const l of ["kk", "en"] as Locale[]) {
    test(`T-14 KBTU courses grouped by year, no grades (${l})`, async ({
      page,
      context,
      baseURL,
    }) => {
      await setLang(context, baseURL, l);
      await page.goto("/");
      await waitHydrated(page);
      const copies = page.locator(".stage-copy > .copy");
      const org = kbtu.copy[l].org;
      const index = await copies.evaluateAll(
        (els, name) => els.findIndex((e) => e.querySelector("p")?.textContent?.trim() === name),
        org,
      );
      expect(index, `chapter "${org}" exists`).toBeGreaterThan(0);

      // Scrolling moves the stage from one chapter to the next.
      await expect(copies.nth(0)).toHaveAttribute("data-state", "active");
      await scrollToStep(page, 1);
      await expect(copies.nth(1)).toHaveAttribute("data-state", "active");
      await expect(copies.nth(0)).toHaveAttribute("data-state", "past");
      await scrollToStep(page, index);
      const chapter = copies.nth(index);
      await expect(chapter).toHaveAttribute("data-state", "active");
      await expect(chapter).not.toHaveAttribute("inert", /.*/);

      await chapter.getByRole("button", { name: ui[l].stage.details }).click();
      const dialog = page.getByRole("dialog");
      await expect(dialog).toBeVisible();
      await expect(dialog.getByText(org, { exact: true })).toBeVisible();
      const courses = kbtu.courses![l];
      await expect(dialog.getByRole("heading", { name: courses.title, exact: true })).toBeVisible();
      expect(courses.groups.length).toBeGreaterThanOrEqual(2);
      for (const group of courses.groups) {
        await expect(dialog.getByText(group.label, { exact: true })).toBeVisible();
        expect(group.label, "group label names a year").toMatch(/20\d\d/);
        for (const name of group.items) {
          await expect(dialog.getByText(name, { exact: true }).first()).toBeAttached();
        }
      }

      const text = await dialog.innerText();
      expect(text).not.toMatch(/\bGPA\b/i);
      expect(text, "letter grades like A- or B+").not.toMatch(
        /(^|[\s(,:;·])[A-F][+-](?=$|[\s),.;·])/m,
      );
      expect(text, "scores out of 100").not.toMatch(/\/\s*100\b/);

      await page.keyboard.press("Escape");
      await expect(dialog).toBeHidden();
    });
  }
});
