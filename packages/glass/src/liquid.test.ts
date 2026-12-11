import { describe, expect, it } from "vitest";
import { applyLiquid, liquidSupported } from "./liquid.js";

const root = () => { const set = new Set<string>(); return { set, classList: { toggle: (c: string, on: boolean) => (on ? set.add(c) : set.delete(c)) } }; };

describe("liquid layer switch", () => {
  it("Chromium (has userAgentData) supports it", () => expect(liquidSupported({ userAgentData: { brands: [] } })).toBe(true));
  it("Safari and Firefox (no userAgentData) do not", () => expect(liquidSupported({})).toBe(false));
  it("no navigator: off", () => expect(liquidSupported(undefined)).toBe(false));
  it("adds lq in Chromium", () => { const r = root(); expect(applyLiquid(r, { userAgentData: {} }, "")).toBe(true); expect(r.set.has("lq")).toBe(true); });
  it("?liquid=off forces the frosted fallback even in Chromium", () => { const r = root(); expect(applyLiquid(r, { userAgentData: {} }, "?liquid=off")).toBe(false); expect(r.set.has("lq")).toBe(false); });
  it("removes lq where unsupported", () => { const r = root(); r.set.add("lq"); applyLiquid(r, {}, ""); expect(r.set.has("lq")).toBe(false); });
});
