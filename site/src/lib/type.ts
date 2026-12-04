// Display type: large on a laptop, pulled toward body size on a phone.
//
// Text of 20px and up is written through these helpers. On a wide screen they give the designed size.
// On a phone (see --kv-k in globals.css) every size moves toward 18px by the same share, so headings
// and big numbers shrink a lot, card titles a little, and the order of sizes never flips.

const BASE = 18;

function scaled(px: number): string {
  return `${BASE}px + ${px - BASE}px * var(--kv-k)`;
}

/** A fixed display size in px. */
export function fs(px: number): string {
  return `calc(${scaled(px)})`;
}

/** A display size that grows with the page width: clamp(min, mid, max). Only the minimum shrinks on a phone. */
export function fsClamp(min: number, mid: string, max: number): string {
  return `clamp(calc(${scaled(min)}),${mid},${max}px)`;
}

/** The px line height that went with a px display size, kept in the same proportion. */
export function lh(fontPx: number, linePx: number): string {
  return `calc((${scaled(fontPx)}) * ${Number((linePx / fontPx).toFixed(4))})`;
}
