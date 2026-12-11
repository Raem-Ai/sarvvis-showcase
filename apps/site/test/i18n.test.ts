import { describe, expect, it } from "vitest";
import { en } from "../src/i18n/en.js";
import { es } from "../src/i18n/es.js";
import { fill, localePath, otherLang, t } from "../src/i18n/index.js";

describe("dictionaries", () => {
  it("Spanish has every English key and no extras", () => expect(Object.keys(es).sort()).toEqual(Object.keys(en).sort()));
  it("no empty strings", () => { for (const d of [en, es]) for (const [k, v] of Object.entries(d)) expect(v.trim(), k).not.toBe(""); });
  it("no long dashes anywhere", () => { for (const d of [en, es]) for (const [k, v] of Object.entries(d)) expect(/[–—]/.test(v), k).toBe(false); });
  it("never says Live or En vivo", () => { for (const d of [en, es]) for (const [k, v] of Object.entries(d)) expect(/\b(live|en vivo)\b/i.test(v), k).toBe(false); });
  it("t() reads the right language", () => { expect(t("en", "nav.pricing")).toBe("Pricing"); expect(t("es", "nav.pricing")).toBe("Precios"); });
  it("the skip link and the two nav labels come from the dictionaries", () => {
    expect(t("en", "a11y.skip")).toBe("Skip to content"); expect(t("es", "a11y.skip")).toBe("Saltar al contenido");
    expect(t("en", "nav.mainLabel")).toBe("Main"); expect(t("es", "nav.mainLabel")).toBe("Principal");
    expect(t("en", "nav.menu")).toBe("Menu"); expect(t("es", "nav.menu")).toBe("Menú");
  });
});
describe("paths", () => {
  it("English has no prefix", () => expect(localePath("en", "/pricing")).toBe("/pricing"));
  it("Spanish is under /es", () => { expect(localePath("es", "/pricing")).toBe("/es/pricing"); expect(localePath("es", "/")).toBe("/es"); });
  it("otherLang flips", () => { expect(otherLang("en")).toBe("es"); expect(otherLang("es")).toBe("en"); });
});
describe("fill", () => {
  it("puts values into {slots}", () => expect(fill("{days}-day free trial", { days: 14 })).toBe("14-day free trial"));
  it("fills every slot, numbers and strings", () => expect(fill("{low} to {high}", { low: "$1", high: 2 })).toBe("$1 to 2"));
  it("leaves an unknown slot visible", () => expect(fill("{rate} each", {})).toBe("{rate} each"));
});
