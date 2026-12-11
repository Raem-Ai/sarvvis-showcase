import { describe, expect, it } from "vitest";
import { pickHero } from "../src/lib/hero-pick.js";

describe("pickHero", () => {
  it("never repeats the last photo when there is a choice", () => {
    for (let i = 0; i < 200; i++) expect(pickHero([1, 3, 4], 3, Math.random)).not.toBe(3);
  });
  it("can pick every photo", () => {
    const seen = new Set<number>(); for (let i = 0; i < 500; i++) seen.add(pickHero([1, 3, 4, 5, 7, 8], null, Math.random));
    expect([...seen].sort((a, b) => a - b)).toEqual([1, 3, 4, 5, 7, 8]);
  });
  it("a pool of one returns it", () => expect(pickHero([6], 6, Math.random)).toBe(6));
  it("is deterministic for a given rand", () => expect(pickHero([1, 3, 4], null, () => 0.5)).toBe(3));
});
