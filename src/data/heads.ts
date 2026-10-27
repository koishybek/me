/**
 * The cut-out heads. Every file shares one canvas — same face width, eyes at the
 * same point — so any head can replace any other in the same box. They are made
 * from one photo by an image model and cut along the jaw.
 */
export const HEADS = [
  "neutral",
  "borik",
  "headphones",
  "laurel",
  "summer",
  "hardhat",
  "student",
  "cowboy",
] as const;

export type HeadKey = (typeof HEADS)[number];

export const headSrc = (key: HeadKey, size: "lg" | "sm" = "lg") =>
  size === "lg" ? `/heads/${key}.webp` : `/heads/${key}-sm.webp`;

export const headSrcSet = (key: HeadKey) => `/heads/${key}-sm.webp 323w, /heads/${key}.webp 862w`;

/** Rendered width of a head box, for srcset — mirrors --box in styles.css. */
export const HEAD_SIZES = "(max-width: 767px) 62vw, (max-width: 1023px) 40vw, 32vw";

/** Width / height of every head file. */
export const HEAD_ASPECT = 1.0094;

/**
 * Top-right corner of what is actually drawn in each file (hair, hat, brim),
 * as fractions of the box — measured when the heads were cut. The "expand"
 * mark sits just outside it.
 */
export const HEAD_CORNER: Record<HeadKey, { right: number; top: number }> = {
  neutral: { right: 0.8, top: 0.183 },
  borik: { right: 0.904, top: 0.018 },
  headphones: { right: 0.86, top: 0.179 },
  laurel: { right: 0.833, top: 0.163 },
  summer: { right: 0.81, top: 0.166 },
  hardhat: { right: 0.819, top: 0.057 },
  student: { right: 0.97, top: 0.056 },
  cowboy: { right: 0.947, top: 0.162 },
};
