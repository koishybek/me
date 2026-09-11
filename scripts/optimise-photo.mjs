/**
 * Re-encode a photo to a web-sized JPEG.
 *
 * Usage: node scripts/optimise-photo.mjs <source> <out.jpg> <maxWidth> [quality]
 *
 * Uses the browser we already depend on for screenshots rather than pulling in
 * an image library: the source is drawn to a canvas at the target size and read
 * back as a JPEG.
 */
import { chromium } from "playwright";
import { readFile, writeFile } from "node:fs/promises";
import { extname } from "node:path";

const [, , src, out, maxWidthArg, qualityArg] = process.argv;
if (!src || !out) {
  console.error("usage: optimise-photo.mjs <source> <out.jpg> <maxWidth> [quality]");
  process.exit(1);
}
const maxWidth = Number(maxWidthArg ?? 1400);
const quality = Number(qualityArg ?? 0.82);

const mime = extname(src).toLowerCase() === ".png" ? "image/png" : "image/jpeg";
const dataUri = `data:${mime};base64,${(await readFile(src)).toString("base64")}`;

let browser;
try {
  browser = await chromium.launch({ headless: true, timeout: 20_000 });
} catch {
  browser = await chromium.launch({ headless: true, channel: "chrome", timeout: 20_000 });
}
const page = await browser.newPage();

const result = await page.evaluate(
  async ({ uri, maxWidth, quality }) => {
    const img = new Image();
    img.src = uri;
    await img.decode();
    const scale = Math.min(1, maxWidth / img.naturalWidth);
    const w = Math.round(img.naturalWidth * scale);
    const h = Math.round(img.naturalHeight * scale);
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, 0, 0, w, h);
    return {
      data: canvas.toDataURL("image/jpeg", quality),
      w,
      h,
      sw: img.naturalWidth,
      sh: img.naturalHeight,
    };
  },
  { uri: dataUri, maxWidth, quality },
);

await browser.close();

const bytes = Buffer.from(result.data.split(",")[1], "base64");
await writeFile(out, bytes);
console.log(
  `${src} ${result.sw}x${result.sh} -> ${out} ${result.w}x${result.h}  ${(bytes.length / 1024).toFixed(0)} KB`,
);
