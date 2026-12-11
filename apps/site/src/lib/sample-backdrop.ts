/**
 * The photo behind the example call (SampleCall.astro). Each theme has two, from that theme's own hero set, and the
 * section shows the first one that is not the hero's photo just above it, so the home page never shows the same person
 * twice in a row. A page with no hero (Home Services) always takes the first, which
 * keeps its photo 7 and 10 band beside photos 1 and 6.
 */
export const SAMPLE_BACKDROPS = { dark: [1, 3], light: [6, 9] } as const;

export type Backdrop = { n: number; src: string };

/** The first backdrop that is not the hero's photo; the first of all if every one is (or there is no hero). */
export function pickBackdrop(list: readonly Backdrop[], heroPhoto: string | null): Backdrop | undefined {
  return list.find((b) => String(b.n) !== heroPhoto) ?? list[0];
}

/** The list a theme's data attribute carries, as JSON; anything broken reads as no photos at all. */
export function readBackdrops(json: string | undefined): Backdrop[] {
  try {
    const v: unknown = JSON.parse(json ?? "");
    if (!Array.isArray(v)) return [];
    const ok = v.every((b) => typeof b === "object" && b !== null && typeof b.n === "number" && typeof b.src === "string");
    return ok ? (v as Backdrop[]) : [];
  } catch { return []; }
}
