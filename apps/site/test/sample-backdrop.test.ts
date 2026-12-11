import { describe, expect, it } from "vitest";
import { HEROES } from "../src/content/heroes.js";
import { SAMPLE_BACKDROPS, pickBackdrop, readBackdrops } from "../src/lib/sample-backdrop.js";

/** The photo behind the example call is never the hero's photo just above it. */
const list = (ns: number[]) => ns.map((n) => ({ n, src: `/_astro/hero-${n}.webp` }));

describe("the example call's backdrop", () => {
  it("has two photos per theme, from that theme's own set: dark 1 then 3, light 6 then 9", () => {
    expect(SAMPLE_BACKDROPS).toEqual({ dark: [1, 3], light: [6, 9] });
    for (const mood of ["dark", "light"] as const) for (const n of SAMPLE_BACKDROPS[mood]) expect(HEROES.find((h) => h.n === n)?.mood).toBe(mood);
  });
  it("takes the first photo when the hero shows another one", () => {
    expect(pickBackdrop(list([1, 3]), "5")?.n).toBe(1);
    expect(pickBackdrop(list([6, 9]), "2")?.n).toBe(6);
  });
  it("skips the hero's photo", () => {
    expect(pickBackdrop(list([1, 3]), "1")?.n).toBe(3);
    expect(pickBackdrop(list([6, 9]), "6")?.n).toBe(9);
  });
  it("takes the first photo on a page with no hero (Home Services keeps its 7 and 10 band beside 1 and 6)", () => {
    expect(pickBackdrop(list([1, 3]), null)?.n).toBe(1);
    expect(pickBackdrop(list([6, 9]), null)?.n).toBe(6);
  });
  it("still returns a photo if every one is the hero's, and nothing if there are none", () => {
    expect(pickBackdrop(list([1]), "1")?.n).toBe(1);
    expect(pickBackdrop([], "1")).toBeUndefined();
  });
  it("reads the list the page ships, and an empty list from anything broken", () => {
    expect(readBackdrops(JSON.stringify(list([1, 3])))).toEqual(list([1, 3]));
    for (const bad of [undefined, "", "{", "null", "[1]", '[{"n":"1","src":"x"}]', '[{"n":1}]']) expect(readBackdrops(bad)).toEqual([]);
  });
});
