import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { es } from "../src/i18n/es.js";

// The call's opening notice and the AI's rulebook say "asistente automatizado", so the
// site says the same word. "Automático" in other phrases (for example "borrado automático") is fine.
function files(dir: string): string[] {
  return readdirSync(dir).flatMap((n) => { const p = join(dir, n); return statSync(p).isDirectory() ? files(p) : [p]; });
}
const text = files(join(__dirname, "..", "src")).filter((f) => /\.(astro|ts|md)$/.test(f));

describe("the Spanish site calls the AI an asistente automatizado", () => {
  it("scans the site source", () => expect(text.length).toBeGreaterThan(0));
  it.each(text)("%s never says asistente automático", (f) =>
    expect(/asistente\s+autom[aá]tico/i.test(readFileSync(f, "utf8").normalize("NFC"))).toBe(false));
  it.each(["faq.ai.a", "steps.4.more"] as const)("es %s says asistente automatizado", (k) =>
    expect(es[k]).toContain("asistente automatizado"));
});
