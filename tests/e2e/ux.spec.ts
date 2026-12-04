/**
 * Navigation, layout at common sizes, links and assets, and the project filter.
 */
import { expect, test, type BrowserContext, type Page } from "playwright/test";
import { ui } from "../../src/data/ui";
import { filterProjects, projects, type Filter } from "../../src/data/projects";
import { site } from "../../src/data/site";

type Locale = "kk" | "ru" | "en";
const LOCALES: Locale[] = ["kk", "ru", "en"];
const SECTIONS = ["about", "experience", "work", "contacts"] as const;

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

const isDesktop = (page: Page) => (page.viewportSize()?.width ?? 0) >= 1024;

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

test.describe("T-04 navigation", () => {
  test("T-04 desktop header links scroll to their sections", async ({ page, context, baseURL }) => {
    test.skip(!isDesktop(page), "Header nav is shown from 1024px");
    await setLang(context, baseURL, "en");
    await page.goto("/");
    await waitHydrated(page);
    const t = ui.en;
    const nav = page.getByRole("navigation", { name: t.nav.menu });
    await expect(nav).toBeVisible();
    await expect(nav.getByRole("link")).toHaveText(SECTIONS.map((s) => t.nav[s]));

    for (const s of ["work", "contacts", "experience", "about"] as const) {
      const link = nav.getByRole("link", { name: t.nav[s], exact: true });
      await link.click();
      // The header marks the section the scroll position is in.
      await expect(link, `${s} becomes current`).toHaveAttribute("aria-current", "location");
      if (s === "work" || s === "contacts") {
        await expect
          .poll(() =>
            page.locator(`#${s}`).evaluate((el) => Math.round(el.getBoundingClientRect().top)),
          )
          .toBeLessThanOrEqual(2);
        await expect
          .poll(() =>
            page.locator(`#${s}`).evaluate((el) => Math.round(el.getBoundingClientRect().top)),
          )
          .toBeGreaterThanOrEqual(-2);
      }
      if (s === "about")
        await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(2);
    }
    expect(page.url(), "in-page navigation keeps the URL").toBe(new URL("/", baseURL).href);
  });

  test("T-04 mobile menu lists the four sections", async ({ page, context, baseURL }) => {
    test.skip(isDesktop(page), "The menu button is shown below 1024px");
    await setLang(context, baseURL, "kk");
    await page.goto("/");
    await waitHydrated(page);
    const t = ui.kk;
    const menu = page.getByRole("button", { name: t.nav.menu, exact: true });
    await expect(menu).toBeVisible();
    await menu.click();
    const closeBtn = page.getByRole("button", { name: t.nav.close, exact: true });
    await expect(closeBtn).toHaveAttribute("aria-expanded", "true");
    for (const s of SECTIONS) {
      await expect(page.getByRole("link", { name: t.nav[s], exact: true })).toBeVisible();
    }
    await page.getByRole("link", { name: t.nav.work, exact: true }).click();
    await expect(menu).toHaveAttribute("aria-expanded", "false");
    await expect(page.getByRole("link", { name: t.nav.contacts, exact: true })).toBeHidden();
    await expect
      .poll(() =>
        page
          .locator("#work")
          .evaluate((el) => Math.abs(Math.round(el.getBoundingClientRect().top))),
      )
      .toBeLessThanOrEqual(2);
  });

  test("T-04 home → case → /work → back → back", async ({ page, context, baseURL }) => {
    await setLang(context, baseURL, "en");
    await page.goto("/");
    await waitHydrated(page);
    const card = page.locator('#work a[href^="/work/"]').first();
    const href = await card.getAttribute("href");
    expect(href).toMatch(/^\/work\/[a-z0-9-]+$/);
    await card.click();
    await expect(page).toHaveURL(new URL(href!, baseURL).href);
    await page.getByRole("link", { name: ui.en.work.backToWork }).first().click();
    await expect(page).toHaveURL(new URL("/work", baseURL).href);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(ui.en.work.all);
    await page.goBack();
    await expect(page).toHaveURL(new URL(href!, baseURL).href);
    await page.goBack();
    await expect(page).toHaveURL(new URL("/", baseURL).href);
    await expect(page.locator("#about")).toBeAttached();
  });
});

test.describe("T-05 responsive layout", () => {
  const VIEWPORTS = [
    { width: 360, height: 640 },
    { width: 390, height: 844 },
    { width: 768, height: 1024 },
    { width: 1280, height: 800 },
    { width: 1920, height: 1080 },
  ];
  const PAGES = ["/", "/work", "/work/qulture", "/guestbook", "/privacy"];

  async function checkFirstScreen(page: Page, l: Locale, label: string) {
    const overflow = await page.evaluate(() => ({
      scroll: document.documentElement.scrollWidth,
      client: document.documentElement.clientWidth,
    }));
    expect
      .soft(overflow.scroll, `horizontal scroll on ${label}`)
      .toBeLessThanOrEqual(overflow.client);
    return overflow;
  }

  for (const vp of VIEWPORTS) {
    for (const l of LOCALES) {
      test(`T-05 ${vp.width}x${vp.height} ${l}`, async ({ page, context, baseURL }, info) => {
        test.skip(
          info.project.name !== "chromium",
          "Viewport sweep runs in Chromium; real devices are covered by the mobile projects",
        );
        await setLang(context, baseURL, l);
        await page.setViewportSize(vp);
        for (const path of PAGES) {
          await page.goto(path);
          await waitHydrated(page);
          await page.evaluate(() => document.fonts.ready);
          await checkFirstScreen(page, l, `${path} @${vp.width}x${vp.height} ${l}`);
          if (path === "/") {
            const t = ui[l];
            await expect
              .soft(
                page.getByRole("button", { name: t.stage.getInTouch }),
                "Get in touch in first screen",
              )
              .toBeInViewport({ ratio: 1 });
            await expect
              .soft(
                page.locator("#about a.chip-btn", { hasText: t.stage.cv }),
                "CV button in first screen",
              )
              .toBeInViewport({ ratio: 1 });
            await expect.soft(page.getByRole("heading", { level: 1 })).toBeInViewport();
            await expect.soft(page.getByText(intro(l))).toBeInViewport();
          }
        }
      });
    }
  }

  for (const l of LOCALES) {
    test(`T-05 native device viewport ${l}`, async ({ page, context, baseURL }, info) => {
      test.skip(!info.project.name.startsWith("mobile"), "Device run only on mobile projects");
      await setLang(context, baseURL, l);
      for (const path of PAGES) {
        await page.goto(path);
        // Let the router finish hydrating before the next goto, or it can interrupt it.
        await waitHydrated(page);
        await page.evaluate(() => document.fonts.ready);
        await checkFirstScreen(page, l, `${path} ${info.project.name} ${l}`);
      }
      await page.goto("/");
      const t = ui[l];
      await expect
        .soft(page.getByRole("button", { name: t.stage.getInTouch }))
        .toBeInViewport({ ratio: 1 });
      await expect
        .soft(page.locator("#about a.chip-btn", { hasText: t.stage.cv }))
        .toBeInViewport({ ratio: 1 });
    });
  }
});

/** The "Off-screen" label of the hobbies line. */
function intro(l: Locale) {
  return { kk: "Экраннан тыс", ru: "Вне экрана", en: "Off-screen" }[l];
}

test.describe("T-06 links and assets", () => {
  test("T-06 internal links and images return 200", async ({ page, request, baseURL }) => {
    const origin = new URL(baseURL ?? "https://koishybek.me").origin;
    const links = new Set<string>();
    const images = new Set<string>();
    for (const path of ["/", "/work", "/privacy"]) {
      await page.goto(path);
      await waitHydrated(page);
      const hrefs = await page.$$eval("a[href]", (as) =>
        as.map((a) => (a as HTMLAnchorElement).href),
      );
      for (const h of hrefs) {
        const u = new URL(h);
        if (u.origin !== origin) continue;
        u.hash = "";
        links.add(u.href);
      }
      const srcs = await page.$$eval("img", (imgs) =>
        imgs.map((i) => (i as HTMLImageElement).getAttribute("src") ?? ""),
      );
      for (const s of srcs) {
        expect(s, `<img> without src on ${path}`).not.toBe("");
        images.add(new URL(s, origin).href);
      }
    }
    expect(links.size).toBeGreaterThan(5);
    const bad: string[] = [];
    for (const url of [...links, ...images]) {
      const res = await request.get(url, { maxRedirects: 0 });
      if (res.status() !== 200) bad.push(`${res.status()} ${url}`);
    }
    test.info().annotations.push({
      type: "checked",
      description: `${links.size} internal links, ${images.size} images`,
    });
    console.log(
      `[T-06] ${test.info().project.name}: ${links.size} internal links, ${images.size} images checked`,
    );
    expect(bad, "every internal link and image answers 200").toEqual([]);
  });

  test("T-06 contact links have the exact URLs", async ({ page }) => {
    await page.goto("/");
    const contacts = page.locator("#contacts");
    const expected = [
      "https://t.me/mrolzz",
      "mailto:koishybek.o@gmail.com",
      "https://github.com/koishybek",
      "https://www.linkedin.com/in/olzhas-koishybek-367787282/",
      "/Olzhas_Koishybek_CV.pdf",
    ];
    for (const href of expected) {
      await expect(contacts.locator(`a[href="${href}"]`).first(), href).toBeAttached();
    }
    // Every link to these services on the page points at the right profile.
    const all = await page.$$eval("a[href]", (as) => as.map((a) => a.getAttribute("href") ?? ""));
    for (const h of all) {
      if (/t\.me\//.test(h)) expect(h.split("?")[0]).toBe(site.telegram);
      if (/github\.com/.test(h)) expect(h).toBe(site.github);
      if (/linkedin\.com/.test(h)) expect(h).toBe(site.linkedin);
      if (h.startsWith("mailto:")) expect(h).toBe("mailto:koishybek.o@gmail.com");
    }
    // External profiles open in a new tab without leaking the opener.
    for (const href of expected.filter((h) => h.startsWith("https://"))) {
      const a = contacts.locator(`a[href="${href}"]`).first();
      await expect(a).toHaveAttribute("target", "_blank");
      await expect(a).toHaveAttribute("rel", /noreferrer|noopener/);
    }
  });
});

test.describe("T-16 projects filter", () => {
  test("T-16 each filter narrows the list to matching rows", async ({ page, context, baseURL }) => {
    await setLang(context, baseURL, "kk");
    await page.goto("/work");
    await waitHydrated(page);
    const t = ui.kk;
    const rows = page.locator("ul.work-list > li");
    const slugs = () =>
      page.$$eval("ul.work-list > li a", (as) =>
        as.map((a) => a.getAttribute("href")!.replace("/work/", "")),
      );
    const counter = page.getByRole("heading", { level: 1 }).locator("sup");

    const all = filterProjects(projects, "all").map((p) => p.slug);
    await expect(rows).toHaveCount(all.length);
    expect(await slugs(), "the deployed list matches the project data").toEqual(all);
    await expect(counter).toHaveText(String(all.length));

    for (const f of ["commercial", "product", "hackathon", "all"] as Filter[]) {
      const button = page.getByRole("button", { name: t.work.filters[f], exact: true });
      await button.click();
      await expect(button).toHaveAttribute("aria-pressed", "true");
      const want = filterProjects(projects, f).map((p) => p.slug);
      await expect(rows).toHaveCount(want.length);
      await expect(counter).toHaveText(String(want.length));
      const got = await slugs();
      expect(got, `rows under "${f}"`).toEqual(want);
      if (f !== "all") {
        expect(got.length, `"${f}" reduces the list`).toBeLessThan(all.length);
        expect(got.length).toBeGreaterThan(0);
        for (const slug of got) {
          expect(projects.find((p) => p.slug === slug)?.category, `${slug} under ${f}`).toBe(f);
        }
      }
    }
  });
});
