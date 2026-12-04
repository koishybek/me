/**
 * The "discuss a project" form, the guestbook form and the cookie notice.
 * Nothing here writes to production: t.me is stubbed and the guestbook POST is mocked.
 */
import { expect, test, type BrowserContext, type Page, type Request } from "playwright/test";
import { ui } from "../../src/data/ui";

type Locale = "kk" | "ru" | "en";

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

async function blockTelegram(context: BrowserContext) {
  await context.route(/^https?:\/\/t\.me\//, (r) =>
    r.fulfill({
      status: 200,
      contentType: "text/html",
      body: "<title>t.me blocked by e2e</title>",
    }),
  );
}

test.describe("forms", () => {
  test.beforeEach(async ({ context }) => {
    await context.addInitScript(() => {
      try {
        localStorage.setItem("cookie-notice", "1");
      } catch {
        /* storage blocked */
      }
    });
    await blockTelegram(context);
  });

  for (const l of ["kk", "en"] as Locale[]) {
    test(`T-08 discuss form validation and Telegram hand-off (${l})`, async ({
      page,
      context,
      baseURL,
    }) => {
      await setLang(context, baseURL, l);
      await page.goto("/");
      await waitHydrated(page);
      const d = ui[l].discuss;

      // Header button on wide screens, the Contacts button on phones; both say the same.
      const opener = page
        .getByRole("button", { name: d.cta, exact: true })
        .filter({ visible: true })
        .first();
      await opener.click();
      const dialog = page.getByRole("dialog", { name: d.title });
      await expect(dialog).toBeVisible();

      const company = dialog.getByRole("textbox", { name: d.company });
      const phone = dialog.getByRole("textbox", { name: d.phone });
      const send = dialog.getByRole("button", { name: d.send });
      await expect(send).toBeDisabled();

      await company.fill("A");
      await phone.fill("7011234567");
      await expect(phone).toHaveValue("+7 701 123 45 67");
      await expect(send, "company with 1 character").toBeDisabled();

      await company.fill("Acme LLP");
      await phone.fill("701123456");
      await expect(phone, "field shows the 9 digits typed").toHaveValue("+7 701 123 45 6");
      await expect(send, "phone with 9 digits").toBeDisabled();

      await phone.fill("7011234567");
      await expect(phone).toHaveValue("+7 701 123 45 67");
      await expect(send).toBeEnabled();

      const chip = dialog.getByRole("button", { name: d.types[0], exact: true });
      await chip.click();
      await expect(chip).toHaveAttribute("aria-pressed", "true");

      const popupPromise = page.waitForEvent("popup");
      await send.click();
      const popup = await popupPromise;
      await popup.waitForLoadState("domcontentloaded");
      const url = new URL(popup.url());
      expect(`${url.origin}${url.pathname}`).toBe("https://t.me/mrolzz");
      const text = url.searchParams.get("text") ?? "";
      expect(text).toContain("Acme LLP");
      expect(text).toContain("+7 701 123 45 67");
      expect(text).toContain(d.types[0]);
      expect(text).toContain(d.messageHeading);
      // The page itself stays put.
      expect(page.url()).toBe(new URL("/", baseURL).href);
      await expect(dialog.getByText(d.sent)).toBeVisible();
      await popup.close();
    });
  }

  test("T-09 guestbook validation, mocked submit, HTML stripped (kk)", async ({
    page,
    context,
    baseURL,
  }) => {
    await setLang(context, baseURL, "kk");
    const writes: Request[] = [];
    // Reads go to the real API; anything else is answered here and never reaches Supabase.
    await page.route("**/rest/v1/guestbook**", async (route) => {
      const req = route.request();
      if (req.method() === "GET" || req.method() === "HEAD") return route.continue();
      writes.push(req);
      await route.fulfill({
        status: 201,
        headers: {
          "access-control-allow-origin": "*",
          "access-control-allow-headers": "*",
          "content-type": "application/json",
        },
        body: "",
      });
    });

    await page.goto("/guestbook");
    await waitHydrated(page);
    const g = ui.kk.guestbook;
    const name = page.getByRole("textbox", { name: g.name, exact: true });
    const city = page.getByRole("textbox", { name: g.city, exact: true });
    const message = page.getByRole("textbox", { name: g.message, exact: true });
    const sign = page.getByRole("button", { name: g.sign, exact: true });
    const status = page.getByRole("status");

    await sign.click();
    await expect(status).toHaveText(g.needFields);

    await name.fill("Тест");
    await sign.click();
    await expect(status, "message still empty").toHaveText(g.needFields);

    await name.fill("<b>x</b>Тест");
    await city.fill("<i>Алматы</i>");
    await message.fill("<b>x</b> e2e сәлем <script>alert(1)</script>");
    const posted = page.waitForRequest(
      (r) => r.url().includes("/rest/v1/guestbook") && r.method() === "POST",
    );
    await sign.click();
    const req = await posted;
    await expect(status).toHaveText(g.thanks);

    expect(writes).toHaveLength(1);
    const body = req.postDataJSON() as Record<string, unknown> | Record<string, unknown>[];
    const row = (Array.isArray(body) ? body[0] : body) as Record<string, string | null>;
    console.log(`[T-09] ${test.info().project.name} mocked POST body: ${JSON.stringify(row)}`);
    for (const [k, v] of Object.entries(row)) {
      if (typeof v === "string") expect(v, `field ${k} has no HTML tags`).not.toMatch(/<[^>]*>/);
    }
    expect(row.name).toBe("xТест");
    expect(row.city).toBe("Алматы");
    expect(row.message).toContain("x e2e сәлем");
    await expect(name).toHaveValue("");
    await expect(message).toHaveValue("");
  });
});

test.describe("T-10 cookie notice", () => {
  test("T-10 notice shows on first visit, closes, stays closed", async ({
    page,
    context,
    baseURL,
  }) => {
    await setLang(context, baseURL, "kk");
    const c = ui.kk.cookie;
    await page.goto("/");
    const notice = page.getByRole("region", { name: c.more });
    await expect(notice).toBeVisible();
    await expect(notice).toContainText(c.text);
    await expect(notice.getByRole("link", { name: c.more })).toHaveAttribute("href", "/privacy");
    const ok = notice.getByRole("button", { name: c.ok, exact: true });
    await ok.click();
    await expect(notice).toBeHidden();
    expect(await page.evaluate(() => localStorage.getItem("cookie-notice"))).toBe("1");

    // The notice is scheduled 1.2 s after mount; give it well over that before
    // concluding it stays closed. This is an absence check, so a bounded wait is the assertion.
    await page.reload();
    await waitHydrated(page);
    await page.waitForTimeout(3_000);
    await expect(notice).toHaveCount(0);

    await page.goto("/privacy");
    await waitHydrated(page);
    await page.waitForTimeout(3_000);
    await expect(page.getByRole("region", { name: c.more })).toHaveCount(0);
  });

  test("T-10 the notice's privacy link opens /privacy and counts as dismissal", async ({
    page,
    context,
    baseURL,
  }) => {
    await setLang(context, baseURL, "ru");
    const c = ui.ru.cookie;
    await page.goto("/work");
    const notice = page.getByRole("region", { name: c.more });
    await expect(notice.getByRole("button", { name: c.ok, exact: true })).toBeVisible();
    await notice.getByRole("link", { name: c.more }).click();
    await expect(page).toHaveURL(new URL("/privacy", baseURL).href);
    expect(await page.evaluate(() => localStorage.getItem("cookie-notice"))).toBe("1");
  });
});
