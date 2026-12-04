// Small helpers for the charts drawn with plain boxes.

/** Bar length in px for `value` on a scale where `max` fills `size` px, never shorter than `min`. */
export function barPx(value: number, max: number, size: number, min: number): number {
  return Math.max(min, Math.round((value / max) * size));
}

/** `value` as a share of `max`, as a CSS percentage with one decimal ("68.6%"). */
export function percent(value: number, max: number): string {
  return `${Math.round((value / max) * 1000) / 10}%`;
}

/** [0, 1, ... n - 1], for marks that repeat without data of their own. */
export function range(n: number): number[] {
  return Array.from({ length: n }, (_, i) => i);
}

/** 1110 -> "1,110". Fixed locale so server and browser render the same text. */
export function formatCount(n: number): string {
  return n.toLocaleString("en-US");
}
