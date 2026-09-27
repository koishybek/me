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

export const headSrcSet = (key: HeadKey) => `/heads/${key}-sm.webp 337w, /heads/${key}.webp 900w`;

/** Rendered width of a head box, for srcset — mirrors --box in styles.css. */
export const HEAD_SIZES = "(max-width: 767px) 62vw, (max-width: 1023px) 40vw, 32vw";

/** Width / height of every head file. */
export const HEAD_ASPECT = 0.9794;

/**
 * Top-right corner of what is actually drawn in each file (hair, hat, brim),
 * as fractions of the box — measured when the heads were cut. The "expand"
 * mark sits just outside it.
 */
export const HEAD_CORNER: Record<HeadKey, { right: number; top: number }> = {
  neutral: { right: 0.791, top: 0.19 },
  borik: { right: 0.871, top: 0.139 },
  headphones: { right: 0.854, top: 0.21 },
  laurel: { right: 0.817, top: 0.191 },
  summer: { right: 0.771, top: 0.223 },
  hardhat: { right: 0.807, top: 0.12 },
  student: { right: 0.968, top: 0.018 },
  cowboy: { right: 0.926, top: 0.159 },
};
