import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { loadBusiness, parseBusiness } from "../src/business.js";

const PATH = fileURLToPath(new URL("../business.json", import.meta.url));
const raw = JSON.parse(readFileSync(PATH, "utf8"));

describe("business.json", () => {
  it("loads", () => expect(loadBusiness(PATH).name).toBe("Coral Breeze Cooling (fictional)"));
  it("uses only a fiction phone number and an .example address", () => {
    expect(raw.phone).toMatch(/^\+1 \(\d{3}\) 555-01\d\d$/);
    expect(raw.email).toMatch(/\.example$/);
  });
  it("rejects a missing name", () => expect(() => parseBusiness({ ...raw, name: "" })).toThrow("business.json: name"));
  it("rejects an unknown time zone", () => expect(() => parseBusiness({ ...raw, timezone: "Mars/Olympus" })).toThrow("timezone"));
  it("rejects hours that close before they open", () =>
    expect(() => parseBusiness({ ...raw, hours: { ...raw.hours, mon: ["18:00", "08:00"] } })).toThrow("hours.mon"));
  it("rejects a missing day", () => {
    const { sun: _sun, ...sixDays } = raw.hours;
    expect(() => parseBusiness({ ...raw, hours: sixDays })).toThrow("hours.sun");
  });
});

describe("clip/urgent-ac.json", () => {
  it("uses only fiction numbers", () => {
    const lines: string[] = JSON.parse(readFileSync(fileURLToPath(new URL("../clip/urgent-ac.json", import.meta.url)), "utf8"));
    for (const n of lines.join("\n").match(/\d{3}\D{0,2}\d{3}\D?\d{4}/g) ?? []) expect(n.replace(/\D/g, "")).toMatch(/^\d{3}55501\d\d$/);
  });
});
