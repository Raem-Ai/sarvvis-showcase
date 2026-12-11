import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const tokens = readFileSync(new URL("./tokens.css", import.meta.url), "utf8");
const glass = readFileSync(new URL("./glass.css", import.meta.url), "utf8");
const VARS = ["--ink", "--muted", "--teal-text", "--amber", "--glass", "--glass-strong", "--well", "--edge", "--edge-hi", "--sheen", "--metal1", "--metal2", "--paper", "--wash"];

describe("tokens.css", () => {
  it.each(VARS)("defines %s at least twice (dark and light)", (v) => expect(tokens.split(`${v}:`).length - 1).toBeGreaterThanOrEqual(2));
  it("follows the device and honours an explicit choice", () => {
    expect(tokens).toContain("@media (prefers-color-scheme: light)");
    expect(tokens).toContain(':root[data-theme="light"]');
    expect(tokens).toContain(':root:not([data-theme="dark"])');
  });
  it("keeps the raised teal cap (the chosen segment, a site's numbered stop) in one place", () => {
    expect(tokens).toContain("--teal-cap: linear-gradient(#7ff0e4, #36d0c2 60%, #22a99c)");
    expect(tokens).toContain("--on-teal: #03201d");
  });
  it("bakes Bold in (deep blur, big radius)", () => { expect(tokens).toContain("--blur: 30px"); expect(tokens).toContain("--radius: 28px"); });
});

describe("glass.css", () => {
  it.each(["g-glass", "g-text-panel", "g-well", "g-liquid", "g-drop", "g-dock", "g-press", "g-seg", "g-switch", "g-lamp", "g-jewel", "g-led", "g-phone", "g-orb", "g-wash"])(
    "defines .%s", (c) => expect(glass).toContain(`.${c}`));
  it("bends only under .lq", () => {
    const urlRules = glass.split("}").filter((r) => r.includes("url(#g-"));
    expect(urlRules.length).toBeGreaterThan(0);
    for (const r of urlRules) expect(r.trim().startsWith(".lq ")).toBe(true);
  });
  it("the chosen segment reads the teal cap token, not its own copy", () => {
    expect(glass).toContain("color: var(--on-teal); background: var(--teal-cap)");
    expect(glass).not.toContain("#7ff0e4");
  });
  it("turns motion off for reduced motion", () => expect(glass).toContain("@media (prefers-reduced-motion: reduce)"));
  it("softens the glass shadow on light, for a choice and for the device, and keeps the dark one", () => {
    const rule = (sel: string) => glass.split("}").map((r) => r.replace(/\/\*[\s\S]*?\*\//g, "").trim()).find((r) => r.startsWith(sel)) ?? "";
    const soft = "0 18px 44px rgba(13,21,23,.10)";
    // :where() keeps the theme part at zero weight: the rule scores (0,1,0), wins over the base .g-glass by coming later,
    // and loses to any component's own shadow (the call button's scoped rule is (0,2,0)).
    const chosen = rule(':where(:root[data-theme="light"]) .g-glass {');
    expect(chosen).toContain(soft);
    const device = glass.split("@media (prefers-color-scheme: light)").slice(1).map((b) => b.split("}")[0]).find((b) => b.includes(':where(:root:not([data-theme="dark"])) .g-glass {')) ?? "";
    expect(device).toContain(soft);
    for (const r of [chosen, device]) expect(r).toContain("inset 0 1px 0 var(--edge-hi)");
    expect(rule(".g-glass { position: relative;")).toContain("0 30px 80px rgba(0,0,0,.45)");
    // No other theme rule may target .g-glass at full weight.
    expect(glass).not.toMatch(/(^|[\s,}])(:root\[data-theme="light"\]|:root:not\(\[data-theme="dark"\]\)) \.g-glass/m);
  });
  it("keeps the text panel's light rules at zero theme weight too, for a choice and for the device", () => {
    // Like .g-glass, so the console's own panel rules win on light as they do on dark.
    const soft = "inset 0 2px 8px rgba(13,21,23,.12)";
    expect(glass).toContain(`:where(:root[data-theme="light"]) .g-text-panel { box-shadow: ${soft}`);
    const device = glass.split("@media (prefers-color-scheme: light)").slice(1).map((b) => b.split("}")[0]).find((b) => b.includes(':where(:root:not([data-theme="dark"])) .g-text-panel {')) ?? "";
    expect(device).toContain(soft);
    expect(glass).not.toMatch(/(^|[\s,}])(:root\[data-theme="light"\]|:root:not\(\[data-theme="dark"\]\)) \.g-text-panel/m);
  });
  it("has no long dashes", () => { for (const s of [tokens, glass]) expect(/[\u2013\u2014]/.test(s)).toBe(false); });
});
