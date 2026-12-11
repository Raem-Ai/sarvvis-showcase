import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { loadBusiness } from "../src/business.js";
import { buildSystemPrompt } from "../src/rulebook.js";

const business = loadBusiness(fileURLToPath(new URL("../business.json", import.meta.url)));
const en = buildSystemPrompt(business, "en");

describe("buildSystemPrompt", () => {
  it.each(["get everyone out now and call 911", "Never invent", "Never quote a repair price",
    "automated assistant. Never claim to be human", "Never share one caller's details", "one question at a time"])(
    "carries the rule: %s", (rule) => expect(en).toContain(rule));
  it("names the assistant and the business", () => {
    expect(en).toContain("You are Brisa");
    expect(en).toContain("Coral Breeze Cooling (fictional)");
  });
  it("carries the business facts as JSON, fees included", () => {
    const facts = JSON.parse(en.slice(en.indexOf("BUSINESS FACTS:") + "BUSINESS FACTS:".length));
    expect(facts.fees).toEqual(business.fees);
    expect(facts.hours.sun).toBeNull();
  });
  it("holds one language for the whole conversation", () => {
    expect(en).toContain("Reply only in English.");
    expect(buildSystemPrompt(business, "es")).toContain("Responde solo en español.");
  });
  it("changes when the business facts change", () =>
    expect(buildSystemPrompt({ ...business, services: ["Pool heaters"] }, "en")).toContain("Pool heaters"));
});
