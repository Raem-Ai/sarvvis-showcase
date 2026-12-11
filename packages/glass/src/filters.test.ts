import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";
import { FILTERS_SVG } from "./filters.js";

// The approved drop map, pinned by its SHA-256 so it can never drift.
const APPROVED_DROP_MAP_SHA256 = "fa1fac742efcab881713cbf794c63ff875e8dfc2315f9d2bfb935c40e84b4c7a";
const hrefOf = (s: string) => /<feImage href="([^"]+)"/.exec(s)?.[1];

describe("SVG filters", () => {
  it("declares g-lens and g-drop", () => { expect(FILTERS_SVG).toContain('id="g-lens"'); expect(FILTERS_SVG).toContain('id="g-drop"'); });
  it("uses the approved drop map verbatim", () => { expect(createHash("sha256").update(hrefOf(FILTERS_SVG) ?? "").digest("hex")).toBe(APPROVED_DROP_MAP_SHA256); });
  it("keeps the approved drop strength", () => { expect(FILTERS_SVG).toContain('scale="-0.4"'); expect(FILTERS_SVG).toContain('stdDeviation="0.0035"'); });
  it("is hidden and takes no space", () => expect(FILTERS_SVG).toMatch(/^<svg[^>]*width="0"[^>]*height="0"[^>]*aria-hidden="true"/));
});
