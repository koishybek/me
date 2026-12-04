/**
 * Required content, checked in the server-rendered HTML of each language:
 * education (AC-04) and the privacy statement (AC-13).
 */
import { expect, test } from "playwright/test";

type Locale = "kk" | "ru" | "en";

const EDUCATION: Record<Locale, string[]> = {
  kk: ["ҚБТУ", "ақпараттық жүйелер", "НЗМ Қарағанды", "Dubuque Senior High School", "2021–2022"],
  ru: [
    "КБТУ",
    "информационные системы",
    "НИШ Караганда",
    "Dubuque Senior High School",
    "2021–2022",
  ],
  en: ["KBTU", "Information Systems", "NIS Karaganda", "Dubuque Senior High School", "2021–2022"],
};

const PRIVACY: Record<Locale, string[]> = {
  kk: ["cookie", "Қонақ кітабы", "Vercel", "koishybek.o@gmail.com", "AutomateMe"],
  ru: ["cookie", "Гостевая книга", "Vercel", "koishybek.o@gmail.com", "AutomateMe"],
  en: ["cookie", "Guestbook", "Vercel", "koishybek.o@gmail.com", "AutomateMe"],
};

test.describe("required content", () => {
  test.skip(
    ({ browserName, isMobile }) => browserName !== "chromium" || isMobile,
    "Server-rendered HTML does not depend on the browser; run once.",
  );

  for (const l of ["kk", "ru", "en"] as Locale[]) {
    test(`T-17 education: KBTU major and school on the home page (${l})`, async ({ request }) => {
      const html = await (await request.get("/", { headers: { Cookie: `lang=${l}` } })).text();
      for (const s of EDUCATION[l]) expect(html, `"${s}" on / in ${l}`).toContain(s);
      expect(html, "the old, wrong major must be gone").not.toContain("BSc Computer Science");
    });

    test(`T-18 privacy statement covers cookie, guestbook, hosting, contact (${l})`, async ({
      request,
    }) => {
      const html = await (
        await request.get("/privacy", { headers: { Cookie: `lang=${l}` } })
      ).text();
      for (const s of PRIVACY[l]) expect(html, `"${s}" on /privacy in ${l}`).toContain(s);
    });
  }
});
