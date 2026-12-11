import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const DEMO = fileURLToPath(new URL("..", import.meta.url));
/**
 * The shape of a real API key, assembled rather than written out: spelling it literally here would make THIS file trip
 * the export's own secret scan, which is the whole point of the check below.
 */
const KEY_SHAPE = new RegExp(`ANTHROPIC_API_KEY|sk-${"ant"}-`);
const keyless = () => {
  const env = { ...process.env };
  delete env.ANTHROPIC_API_KEY;
  return env;
};

describe("npm run demo", () => {
  it("plays the urgent AC call end to end with no key, and records it", { timeout: 60_000 }, () => {
    const cast = join(mkdtempSync(join(tmpdir(), "demo-cast-")), "demo.cast");
    const r = spawnSync(process.execPath, ["--import", "tsx", "src/main.ts", "--playback", "--record", cast], { cwd: DEMO, env: keyless(), encoding: "utf8" });
    expect(r.status, r.stderr).toBe(0);
    // Rows are word-wrapped to the 92-column window with a hanging indent; joining the wraps gives each line back whole.
    const shown = r.stdout.replace(/\x1b\[[0-9;]*m/g, "");
    const tooWide = shown.split("\n").filter((row) => [...row].length > 92);
    expect(tooWide, "rows wider than the recorded window").toEqual([]);
    const text = shown.replace(/\n +/g, " ");
    expect(text).toContain("Brisa: Thanks for calling Coral Breeze Cooling.");
    expect(text).toContain("Owner's phone: URGENT job (No AC in the heat), request #1042: Maria Lopez, 42 Coral Lane. AC stopped cooling, baby at home. Call +13055550142.");
    expect(text).toContain("Help is on the way.");
    const [header, ...lines] = readFileSync(cast, "utf8").trim().split("\n");
    expect(JSON.parse(header!)).toEqual({ version: 2, width: 92, height: 30 });
    expect(lines.join("\n")).toContain("Owner's phone");
    expect(lines.join("\n")).not.toMatch(KEY_SHAPE);
  });

  it("without a key and without --playback, explains and exits 1", { timeout: 60_000 }, () => {
    const r = spawnSync(process.execPath, ["--import", "tsx", "src/main.ts"], { cwd: DEMO, env: keyless(), encoding: "utf8", input: "" });
    expect(r.status).toBe(1);
    expect(r.stderr).toContain("ANTHROPIC_API_KEY");
    expect(r.stderr).toContain("--playback");
  });
});
