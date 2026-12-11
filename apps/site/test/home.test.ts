import { describe, expect, it } from "vitest";
import { en } from "../src/i18n/en.js";
import { es } from "../src/i18n/es.js";

describe("home copy", () => {
  it("has the four steps", () => { for (const k of ["steps.1.t", "steps.2.t", "steps.3.t", "steps.4.t"] as const) expect(en[k]).toBeTruthy(); });
  it.each([["en", en], ["es", es]] as const)("price preview never types a price (%s)", (_l, d) => {
    for (const [k, v] of Object.entries(d)) if (k.startsWith("preview.")) expect(/\$\d|\d¢/.test(v), k).toBe(false);
  });
});
