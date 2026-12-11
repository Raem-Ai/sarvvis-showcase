import { describe, expect, it } from "vitest";
import { DEMO_NUMBER, PAGE_PATHS, showDemoNumber, signupUrl } from "../src/site.js";

describe("site constants", () => {
  it("the demo number is the SARVVIS demo line", () => expect(DEMO_NUMBER).toEqual({ display: "(555) 010-0000", tel: "+15550100000" }));
  it("is hidden unless the build says 1", () => {
    expect(showDemoNumber({})).toBe(false);
    expect(showDemoNumber({ PUBLIC_SHOW_DEMO_NUMBER: "0" })).toBe(false);
    expect(showDemoNumber({ PUBLIC_SHOW_DEMO_NUMBER: "1" })).toBe(true);
  });
  it("signup carries the language", () => {
    expect(signupUrl("en")).toBe("https://console.sarvvis.ai/signup");
    expect(signupUrl("es")).toBe("https://console.sarvvis.ai/signup?lang=es");
  });
  it("nine pages", () => expect(Object.keys(PAGE_PATHS)).toHaveLength(9));
});
