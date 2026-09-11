/**
 * Download the webfonts into public/fonts and emit src/fonts.css.
 *
 * Self-hosted on purpose: a Google Fonts <link> is a render-blocking request to
 * a third party, which delays first paint (and is slow from some networks).
 * Run with `npm run fonts` — only needed when the font list changes.
 */
import { mkdir, writeFile } from "node:fs/promises";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const FONT_DIR = join(ROOT, "public", "fonts");

// A modern UA is required, or the API serves ttf instead of woff2.
const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Safari/537.36";

const FAMILIES = [
  "Instrument+Sans:wght@400;500;600",
  "Instrument+Serif:ital@1",
  "Golos+Text:wght@400;500;600",
  "Playfair+Display:ital@1",
];

// Cyrillic and latin only — we do not serve Greek or Vietnamese readers.
const KEEP_SUBSETS = new Set(["latin", "latin-ext", "cyrillic", "cyrillic-ext"]);

const url = `https://fonts.googleapis.com/css2?${FAMILIES.map((f) => `family=${f}`).join("&")}&display=swap`;

const css = await fetch(url, { headers: { "User-Agent": UA } }).then((r) => {
  if (!r.ok) throw new Error(`Google Fonts returned ${r.status}`);
  return r.text();
});

await mkdir(FONT_DIR, { recursive: true });

const blocks = css.split("/*").slice(1);
const out = [
  "/* Self-hosted webfonts. Regenerate with `npm run fonts`; do not edit by hand. */",
  "",
];
let saved = 0;

for (const block of blocks) {
  const subset = block.slice(0, block.indexOf("*/")).trim();
  if (!KEEP_SUBSETS.has(subset)) continue;

  const body = block.slice(block.indexOf("*/") + 2);
  const family = /font-family: '([^']+)'/.exec(body)?.[1];
  const style = /font-style: (\w+)/.exec(body)?.[1] ?? "normal";
  const weight = /font-weight: ([\d\s]+)/.exec(body)?.[1]?.trim() ?? "400";
  const range = /unicode-range: ([^;]+);/.exec(body)?.[1];
  const src = /src: url\(([^)]+)\)/.exec(body)?.[1];
  if (!family || !src) continue;

  const slug = `${family.toLowerCase().replace(/\s+/g, "-")}-${style}-${weight.replace(/\s+/g, "_")}-${subset}.woff2`;
  const bytes = Buffer.from(
    await fetch(src, { headers: { "User-Agent": UA } }).then((r) => r.arrayBuffer()),
  );
  await writeFile(join(FONT_DIR, slug), bytes);
  saved += bytes.length;

  out.push(
    "@font-face {",
    `  font-family: "${family}";`,
    `  font-style: ${style};`,
    `  font-weight: ${weight};`,
    "  font-display: swap;",
    `  src: url("/fonts/${slug}") format("woff2");`,
    ...(range ? [`  unicode-range: ${range};`] : []),
    "}",
    "",
  );
  console.log(`  ${slug}  ${(bytes.length / 1024).toFixed(1)} KB`);
}

await writeFile(join(ROOT, "src", "fonts.css"), out.join("\n"), "utf8");
console.log(
  `\nTotal ${(saved / 1024).toFixed(1)} KB across ${out.filter((l) => l === "@font-face {").length} faces.`,
);
