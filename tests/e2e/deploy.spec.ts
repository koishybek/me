/**
 * Checks on the deployment itself: HTTPS, HSTS, the CV file, and load performance.
 */
import { expect, test } from "playwright/test";

test.describe("T-13 deployed-site checks", () => {
  test.skip(
    ({ browserName, isMobile }) => browserName !== "chromium" || isMobile,
    "HTTP-level checks do not depend on the browser; run once.",
  );

  test("T-13 http redirects to https", async ({ request, baseURL }) => {
    const host = new URL(baseURL ?? "https://koishybek.me").host;
    const res = await request.get(`http://${host}/`, { maxRedirects: 0 });
    expect([301, 302, 307, 308]).toContain(res.status());
    expect(res.headers()["location"]).toMatch(new RegExp(`^https://${host.replace(".", "\\.")}/?`));
    console.log(`[T-13] http://${host}/ → ${res.status()} ${res.headers()["location"]}`);
  });

  test("T-13 Strict-Transport-Security header", async ({ request }) => {
    for (const path of ["/", "/work", "/privacy"]) {
      const res = await request.get(path);
      const hsts = res.headers()["strict-transport-security"];
      expect(hsts, `HSTS on ${path}`).toBeTruthy();
      const maxAge = Number(/max-age=(\d+)/i.exec(hsts ?? "")?.[1] ?? 0);
      expect(maxAge, "max-age of at least 180 days").toBeGreaterThanOrEqual(15_552_000);
      if (path === "/") console.log(`[T-13] Strict-Transport-Security: ${hsts}`);
    }
  });

  test("T-13 CV PDF is served", async ({ request }) => {
    const res = await request.get("/Olzhas_Koishybek_CV.pdf");
    expect(res.status()).toBe(200);
    expect(res.headers()["content-type"]).toMatch(/^application\/pdf/);
    const body = await res.body();
    expect(body.subarray(0, 5).toString("latin1")).toBe("%PDF-");
    console.log(
      `[T-13] CV: ${res.status()} ${res.headers()["content-type"]}, ${body.length} bytes`,
    );
  });
});

test.describe("T-15 performance", () => {
  test("T-15 LCP and transferred bytes on / (cold load)", async ({ page, context }, info) => {
    test.skip(
      info.project.name !== "chromium",
      "LCP API and CDP byte counts: Chromium desktop only",
    );
    await context.addInitScript(() => {
      try {
        localStorage.setItem("cookie-notice", "1");
      } catch {
        /* storage blocked */
      }
    });

    const cdp = await context.newCDPSession(page);
    await cdp.send("Network.enable");
    await cdp.send("Network.setCacheDisabled", { cacheDisabled: true });
    let bytes = 0;
    let requests = 0;
    cdp.on("Network.loadingFinished", (e) => {
      bytes += e.encodedDataLength;
      requests += 1;
    });

    await page.goto("/", { waitUntil: "load" });
    await page.waitForLoadState("networkidle");

    const lcp = await page.evaluate(
      () =>
        new Promise<{ time: number; element: string; size: number }>((resolve) => {
          new PerformanceObserver((list) => {
            const entries = list.getEntries() as (PerformanceEntry & {
              element?: Element | null;
              size?: number;
            })[];
            const last = entries[entries.length - 1]!;
            const el = last.element;
            resolve({
              time: Math.round(last.startTime),
              size: last.size ?? 0,
              element: el
                ? `${el.tagName.toLowerCase()}${el.className ? "." + String(el.className).split(" ")[0] : ""}`
                : "?",
            });
          }).observe({ type: "largest-contentful-paint", buffered: true });
        }),
    );
    const resourceBytes = await page.evaluate(() =>
      performance
        .getEntriesByType("resource")
        .concat(performance.getEntriesByType("navigation"))
        .reduce((sum, e) => sum + ((e as PerformanceResourceTiming).transferSize || 0), 0),
    );

    const line = `[T-15] LCP=${lcp.time} ms (element ${lcp.element}, size ${lcp.size}px²); transferred=${bytes} bytes (${(bytes / 1024).toFixed(1)} KiB, ${requests} requests via CDP; ${resourceBytes} bytes via Resource Timing)`;
    console.log(line);
    info.annotations.push({ type: "LCP (ms)", description: String(lcp.time) });
    info.annotations.push({ type: "transferred (bytes)", description: String(bytes) });
    expect(lcp.time, "LCP under 2.5 s").toBeLessThan(2500);
  });
});
