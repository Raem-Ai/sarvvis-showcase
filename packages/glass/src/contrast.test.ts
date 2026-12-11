import { describe, expect, it } from "vitest";
import { composite, contrastRatio } from "./contrast.js";

describe("contrast math (WCAG 2.x)", () => {
  it("black on white is 21", () => expect(contrastRatio("#000000", "#ffffff")).toBeCloseTo(21, 1));
  it("same colour is 1", () => expect(contrastRatio("#36d0c2", "#36d0c2")).toBeCloseTo(1, 5));
  it("composites rgba over a hex", () => expect(composite("rgba(0,0,0,.5)", "#ffffff")).toBe("#808080"));
});

// The kit's own pairs. Text on glass sits on --glass-strong (g-text-panel), composited over the theme paper.
const DARK = { paper: "#050607", glassStrong: "rgba(10,16,18,.62)", ink: "#eef3f4", muted: "#b9c6c9", teal: "#5fe3d6", amber: "#f0b46c" };
const LIGHT = { paper: "#f3f5f4", glassStrong: "rgba(255,255,255,.72)", ink: "#0b1416", muted: "#3d4b52", teal: "#0b6b64", amber: "#9a5c14" };

describe.each([["dark", DARK], ["light", LIGHT]] as const)("%s theme text on a text panel", (_n, t) => {
  const panel = composite(t.glassStrong, t.paper);
  it("ink is AAA (7+)", () => expect(contrastRatio(t.ink, panel)).toBeGreaterThanOrEqual(7));
  it("muted is AA (4.5+)", () => expect(contrastRatio(t.muted, panel)).toBeGreaterThanOrEqual(4.5));
  it("teal text is AA (4.5+)", () => expect(contrastRatio(t.teal, panel)).toBeGreaterThanOrEqual(4.5));
  it("amber text is AA (4.5+)", () => expect(contrastRatio(t.amber, panel)).toBeGreaterThanOrEqual(4.5));
});
