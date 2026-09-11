/**
 * Generate the static assets that are easier to render than to draw:
 *   public/og.jpg      1200x630 social card, rendered from scripts/og-template.html
 *   public/sitemap.xml every route, derived from src/data/projects.ts
 *   public/robots.txt  with a sitemap pointer
 *
 * Run with `npm run assets`. Re-run after adding or removing a project.
 */
import { chromium } from "playwright";
import { writeFile } from "node:fs/promises";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

import { projects } from "../src/data/projects.ts";
import { SITE_URL } from "../src/data/site.ts";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const PUBLIC = join(ROOT, "public");

async function buildOgImage() {
  let browser;
  try {
    browser = await chromium.launch({ headless: true, timeout: 20_000 });
  } catch {
    browser = await chromium.launch({ headless: true, channel: "chrome", timeout: 20_000 });
  }
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.goto(pathToFileURL(join(ROOT, "scripts", "og-template.html")).href, {
    waitUntil: "networkidle",
  });
  // Wait for the webfonts, or the card renders in a system fallback.
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(400);
  await page.screenshot({ path: join(PUBLIC, "og.jpg"), type: "jpeg", quality: 90 });
  await browser.close();
  console.log("  public/og.jpg          1200x630");
}

async function buildSitemap() {
  const now = new Date().toISOString().slice(0, 10);
  const urls = [
    { loc: `${SITE_URL}/`, priority: "1.0" },
    { loc: `${SITE_URL}/work`, priority: "0.8" },
    { loc: `${SITE_URL}/guestbook`, priority: "0.4" },
    ...projects.map((p) => ({ loc: `${SITE_URL}/work/${p.slug}`, priority: "0.6" })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${now}</lastmod>
    <priority>${u.priority}</priority>
  </url>`,
  )
  .join("\n")}
</urlset>
`;
  await writeFile(join(PUBLIC, "sitemap.xml"), xml, "utf8");
  console.log(`  public/sitemap.xml     ${urls.length} urls`);
}

async function buildRobots() {
  const txt = `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;
  await writeFile(join(PUBLIC, "robots.txt"), txt, "utf8");
  console.log("  public/robots.txt");
}

console.log("Building static assets:");
// Text first: these never fail, so a browser problem cannot cost us the sitemap.
await buildSitemap();
await buildRobots();
await buildOgImage();
console.log("Done.");
process.exit(0);
