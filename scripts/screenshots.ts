/**
 * Capture desktop + mobile screenshots for every project that has a URL.
 *
 * Sources its list from src/data/projects.ts, so the data file stays the single
 * source of truth. Per-project tweaks — a deeper path, a seeded login, a phone
 * frame for mobile-only apps — live in scripts/shot-targets.json, which can also
 * add targets that are not in projects.ts (a local dev server, say).
 *
 * Usage:
 *   npm run shots              capture everything with a url
 *   npm run shots -- qulture   capture only the slugs named on the command line
 *
 * Runs on node's native TypeScript stripping (node >= 22.6) — see package.json.
 */
import { chromium, type Browser, type BrowserContext, type Page } from "playwright";
import { mkdir, writeFile, readFile, readdir, access } from "node:fs/promises";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

import { projects } from "../src/data/projects.ts";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT_DIR = join(ROOT, "public", "shots");

const DESKTOP = { width: 1440, height: 900 };
const MOBILE = { width: 390, height: 844 };
const QUALITY = 82;
const SETTLE_MS = 1500;
const NAV_TIMEOUT = 45_000;

type Target = {
  slug: string;
  /** Omitted only when sourceImage is set. */
  url?: string;
  /** Extra path appended after the seeded storage is in place, e.g. "/onboarding". */
  path?: string;
  /**
   * Route to reach through the SPA's own router once the app has booted, instead of a
   * fresh navigation. Needed where a route guard redirects on first paint, before the
   * auth effect has read storage — a hard load would bounce straight back to login.
   */
  clientRoute?: string;
  /**
   * localStorage entries written before the app boots — for client-gated demos.
   * Values may reference an env var as "${NAME}" so secrets stay out of the repo;
   * put those in .env.local, which is gitignored.
   */
  storage?: Record<string, string>;
  /** Extra selectors to hide on this project only. */
  hide?: string[];
  /** Present the mobile capture in a phone frame instead of a wide, mostly empty shot. */
  frame?: "phone";
  /**
   * Use an image already on disk instead of visiting a url. For projects that cannot be
   * served here (they need Docker, a private database, or a backend that is not running)
   * but whose own repo holds real captures of the running app. Paths are relative to this
   * repo's root, so they point across the sibling project folders.
   */
  sourceImage?: string;
  mobileSourceImage?: string;
  /** Wait longer than the default for heavy apps. */
  settleMs?: number;
  note?: string;
};

/** Cookie/consent banners and dev-tool badges that would otherwise sit on top of the shot. */
const HIDE_SELECTORS = [
  "#onetrust-consent-sdk",
  "#CybotCookiebotDialog",
  ".cookie-banner",
  ".cookie-consent",
  "[class*='cookie-banner']",
  "[class*='cookieConsent']",
  "[class*='CookieConsent']",
  "[id*='cookie-banner']",
  "[id*='cookieConsent']",
  "[aria-label*='cookie' i]",
  "[class*='gdpr' i]",
  "#hs-eu-cookie-confirmation",
  ".grecaptcha-badge",
  // Builder/dev badges injected into deployed previews.
  "#trae-badge-plugin",
  ".trae-badge",
  "#lovable-badge",
  "[class*='lovable-badge']",
  "#vercel-live-feedback",
  "vercel-live-feedback",
];

function hideCss(extra: string[] = []) {
  const all = [...HIDE_SELECTORS, ...extra];
  return `
  ${all.join(",\n  ")} {
    display: none !important;
    visibility: hidden !important;
  }
  /* Freeze animation so repeat runs produce identical frames. */
  *, *::before, *::after {
    animation-duration: 0s !important;
    animation-delay: 0s !important;
    transition-duration: 0s !important;
    transition-delay: 0s !important;
    caret-color: transparent !important;
  }
`;
}

async function exists(path: string) {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
}

/** Prefer playwright's own chromium; fall back to the machine's Chrome. */
async function launch(): Promise<Browser> {
  try {
    return await chromium.launch({ headless: true });
  } catch {
    console.log("  (bundled chromium unavailable — falling back to system Chrome)\n");
    return await chromium.launch({ headless: true, channel: "chrome" });
  }
}

async function loadExtraTargets(): Promise<Target[]> {
  const path = join(ROOT, "scripts", "shot-targets.json");
  if (!(await exists(path))) return [];
  try {
    const parsed = JSON.parse(await readFile(path, "utf8"));
    return Array.isArray(parsed) ? (parsed as Target[]) : [];
  } catch (err) {
    console.warn(`  ! could not parse shot-targets.json: ${(err as Error).message}`);
    return [];
  }
}

/** Expand "${NAME}" placeholders from the environment; drop the seed if any are missing. */
function resolveStorage(target: Target): Record<string, string> | undefined {
  if (!target.storage) return undefined;
  const out: Record<string, string> = {};
  const missing: string[] = [];
  for (const [key, raw] of Object.entries(target.storage)) {
    out[key] = raw.replace(/\$\{(\w+)\}/g, (_, name: string) => {
      const value = process.env[name];
      if (!value) missing.push(name);
      return value ?? "";
    });
  }
  if (missing.length) {
    const names = [...new Set(missing)].join(", ");
    console.log(`\n    (${target.slug}: storage seed skipped — set ${names} in .env.local)`);
    return undefined;
  }
  return out;
}

async function settle(page: Page, target: Target) {
  // networkidle is best-effort: apps that poll or hold a websocket never reach it.
  await page
    .waitForLoadState("networkidle", { timeout: 15_000 })
    .catch(() => console.log(`\n    (${target.slug}: no network idle, continuing)`));
  await page.addStyleTag({ content: hideCss(target.hide) });
  await page.waitForTimeout(target.settleMs ?? SETTLE_MS);
  // Re-apply: some widgets mount their own <style> after first paint.
  await page.addStyleTag({ content: hideCss(target.hide) }).catch(() => {});
  await page.keyboard.press("Escape").catch(() => {});
}

async function capture(
  context: BrowserContext,
  target: Target,
  viewport: { width: number; height: number },
  outFile: string,
) {
  if (!target.url) throw new Error(`${target.slug}: no url to capture`);
  const url = target.url;
  const page = await context.newPage();
  await page.setViewportSize(viewport);
  try {
    const storage = resolveStorage(target);
    if (storage) {
      // Seed before the app boots, then reload so its bootstrap sees the values.
      await page.goto(url, { waitUntil: "domcontentloaded", timeout: NAV_TIMEOUT });
      await page.evaluate((entries: Record<string, string>) => {
        for (const [k, v] of Object.entries(entries)) localStorage.setItem(k, v);
      }, storage);
    }

    const dest = target.path ? new URL(target.path, url).toString() : url;
    await page.goto(dest, { waitUntil: "domcontentloaded", timeout: NAV_TIMEOUT });
    await settle(page, target);

    if (target.clientRoute) {
      await page.evaluate((route: string) => {
        window.history.pushState({}, "", route);
        window.dispatchEvent(new PopStateEvent("popstate"));
      }, target.clientRoute);
      await settle(page, target);
    }

    await page.screenshot({ path: outFile, type: "jpeg", quality: QUALITY });
  } finally {
    await page.close();
  }
}

/**
 * Mobile-only apps render as a narrow column stranded in grey at 1440px.
 * Present the phone capture as a phone instead, on the site's own paper ground.
 */
async function framePhone(context: BrowserContext, mobileFile: string, outFile: string) {
  const data = await readFile(mobileFile);
  const uri = `data:image/jpeg;base64,${data.toString("base64")}`;
  const page = await context.newPage();
  await page.setViewportSize(DESKTOP);
  const html = `<!doctype html><meta charset="utf-8"><style>
    html,body{margin:0;height:100%}
    body{background:#EEE9DE;display:flex;align-items:center;justify-content:center}
    img{height:86%;width:auto;display:block;border:1px solid rgba(42,40,37,.14);border-radius:28px}
  </style><img src="${uri}">`;
  try {
    await page.setContent(html, { waitUntil: "load" });
    await page.waitForTimeout(300);
    await page.screenshot({ path: outFile, type: "jpeg", quality: QUALITY });
  } finally {
    await page.close();
  }
}

/** Render an image file that already exists on disk into a standard-sized capture. */
async function renderImage(
  context: BrowserContext,
  file: string,
  outFile: string,
  mode: "cover" | "phone",
) {
  const data = await readFile(join(ROOT, file));
  const ext = file.toLowerCase().endsWith(".png") ? "png" : "jpeg";
  const uri = `data:image/${ext};base64,${data.toString("base64")}`;
  const page = await context.newPage();
  await page.setViewportSize(DESKTOP);
  const style =
    mode === "phone"
      ? `body{background:#EEE9DE;display:flex;align-items:center;justify-content:center}
         img{height:86%;width:auto;display:block;border:1px solid rgba(42,40,37,.14);border-radius:28px}`
      : `body{background:#EEE9DE}
         img{width:100%;height:100%;object-fit:cover;object-position:top left;display:block}`;
  const html = `<!doctype html><meta charset="utf-8"><style>
    html,body{margin:0;height:100%} ${style}
  </style><img src="${uri}">`;
  try {
    await page.setContent(html, { waitUntil: "load" });
    await page.waitForTimeout(300);
    await page.screenshot({ path: outFile, type: "jpeg", quality: QUALITY });
  } finally {
    await page.close();
  }
}

async function shoot(browser: Browser, target: Target) {
  const context = await browser.newContext({
    deviceScaleFactor: 1,
    locale: "ru-RU",
    timezoneId: "Asia/Almaty",
    reducedMotion: "reduce",
    userAgent:
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Safari/537.36",
  });
  const desktopFile = join(OUT_DIR, `${target.slug}.jpg`);
  const mobileFile = join(OUT_DIR, `${target.slug}-mobile.jpg`);
  try {
    if (target.sourceImage) {
      await renderImage(
        context,
        target.sourceImage,
        desktopFile,
        target.frame === "phone" ? "phone" : "cover",
      );
      if (target.mobileSourceImage) {
        await renderImage(context, target.mobileSourceImage, mobileFile, "cover");
      }
      return;
    }
    await capture(context, target, MOBILE, mobileFile);
    if (target.frame === "phone") {
      await framePhone(context, mobileFile, desktopFile);
    } else {
      await capture(context, target, DESKTOP, desktopFile);
    }
  } finally {
    await context.close();
  }
}

async function main() {
  const only = process.argv.slice(2).filter((a) => !a.startsWith("-"));

  const fromData: Target[] = projects
    .filter((p): p is typeof p & { url: string } => Boolean(p.url))
    .map((p) => ({ slug: p.slug, url: p.url }));

  const extra = await loadExtraTargets();
  const bySlug = new Map<string, Target>();
  for (const t of fromData) bySlug.set(t.slug, t);
  // An entry in shot-targets.json refines the data-file entry rather than replacing it,
  // so a local-only target still needs its own url there.
  for (const t of extra) bySlug.set(t.slug, { ...bySlug.get(t.slug), ...t });

  let targets = [...bySlug.values()].filter((t) => t.url || t.sourceImage);
  if (only.length) targets = targets.filter((t) => only.includes(t.slug));

  if (!targets.length) {
    console.log("Nothing to capture.");
    return;
  }

  await mkdir(OUT_DIR, { recursive: true });
  const browser = await launch();

  const ok: string[] = [];
  const failed: { slug: string; reason: string }[] = [];

  console.log(`Capturing ${targets.length} project(s) -> public/shots/\n`);

  for (const target of targets) {
    let lastErr: unknown;
    // One retry: these are third-party hosts and cold starts are common.
    for (let attempt = 1; attempt <= 2; attempt++) {
      try {
        process.stdout.write(`  ${target.slug}${attempt > 1 ? " (retry)" : ""} ... `);
        await shoot(browser, target);
        console.log("ok");
        ok.push(target.slug);
        lastErr = undefined;
        break;
      } catch (err) {
        lastErr = err;
        console.log("failed");
      }
    }
    if (lastErr) {
      const reason = (lastErr as Error).message.split("\n")[0];
      failed.push({ slug: target.slug, reason });
      console.log(`    -> ${reason}`);
    }
  }

  await browser.close();
  // Sheet lists everything in public/shots, not just this run, so capturing one
  // slug does not blank out the rest.
  await writeContactSheet();

  console.log(`\nDone. ${ok.length} captured, ${failed.length} failed.`);
  if (failed.length) {
    console.log("Failed:");
    for (const f of failed) console.log(`  - ${f.slug}: ${f.reason}`);
  }
  console.log("Contact sheet: public/shots/_index.html");
}

async function writeContactSheet() {
  const files = await readdir(OUT_DIR);
  const slugs = files
    .filter((f) => f.endsWith(".jpg") && !f.endsWith("-mobile.jpg"))
    .map((f) => f.slice(0, -4))
    .sort();
  const mobile = new Set(files.filter((f) => f.endsWith("-mobile.jpg")));
  const byName = new Map(projects.map((p) => [p.slug, p.name]));
  const cards = slugs
    .map((slug) => {
      const name = byName.get(slug) ?? slug;
      const m = mobile.has(`${slug}-mobile.jpg`)
        ? `
    <a class="m" href="./${slug}-mobile.jpg" target="_blank"><img src="./${slug}-mobile.jpg" alt="${name} mobile" loading="lazy"></a>`
        : "";
      return `  <figure>
    <a href="./${slug}.jpg" target="_blank"><img src="./${slug}.jpg" alt="${name} desktop" loading="lazy"></a>${m}
    <figcaption><b>${name}</b><span>${slug}</span></figcaption>
  </figure>`;
    })
    .join("\n");

  const html = `<!doctype html>
<meta charset="utf-8">
<title>Shots — contact sheet</title>
<style>
  :root { --paper:#F6F3EC; --deep:#EEE9DE; --ink:#2A2825; --soft:#7A756C; --hair:rgba(42,40,37,.14); }
  body { margin:0; padding:40px 24px; background:var(--paper); color:var(--ink);
         font:14px/1.5 ui-sans-serif, system-ui, sans-serif; }
  h1 { font-size:28px; font-weight:600; letter-spacing:-.01em; margin:0 0 4px; }
  p.sub { color:var(--soft); margin:0 0 32px; }
  .grid { display:grid; gap:28px; grid-template-columns:repeat(auto-fill, minmax(380px, 1fr)); max-width:1600px; }
  figure { margin:0; }
  figure img { width:100%; display:block; border:1px solid var(--hair); border-radius:12px; background:var(--deep); }
  figure .m { display:block; width:34%; margin-top:8px; }
  figcaption { margin-top:10px; display:flex; justify-content:space-between; align-items:baseline; gap:12px; }
  figcaption span { color:var(--soft); font-size:12px; }
</style>
<h1>Contact sheet</h1>
<p class="sub">${slugs.length} projects · desktop 1440×900, mobile 390×844 · click to open full size</p>
<div class="grid">
${cards}
</div>
`;
  await writeFile(join(OUT_DIR, "_index.html"), html, "utf8");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
