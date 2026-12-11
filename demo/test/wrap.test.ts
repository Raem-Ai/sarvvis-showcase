import { describe, expect, it } from "vitest";
import { visibleLength, wrap } from "../src/wrap.js";

const CYAN = "\x1b[36m";
const YELLOW = "\x1b[1;33m";
const RESET = "\x1b[0m";
const plain = (s: string) => s.replace(/\x1b\[[0-9;]*m/g, "");
const rowsOf = (s: string) => plain(s).split("\n");

describe("wrap", () => {
  it("breaks plain text between words, never inside one", () => {
    expect(wrap("the quick brown fox jumps", 10, 0)).toBe("the quick\nbrown fox\njumps");
  });

  it("gives continuation rows a hanging indent and keeps them inside the width", () => {
    const out = wrap("Brisa: one two three four five six", 16, 7);
    expect(out).toBe("Brisa: one two\n       three\n       four five\n       six");
    for (const row of rowsOf(out)) expect([...row].length).toBeLessThanOrEqual(16);
  });

  it("hard-breaks only a word longer than the row, and only that word", () => {
    expect(wrap("go abcdefghijkl now", 5, 0)).toBe("go\nabcde\nfghij\nkl\nnow");
  });

  it("leaves a line of exactly the width alone", () => {
    expect(wrap("abcde fghij", 11, 0)).toBe("abcde fghij");
  });

  it("leaves empty lines and blank rows between lines alone", () => {
    expect(wrap("", 10, 0)).toBe("");
    expect(wrap("\nBrisa: hi there friend\n\n", 13, 7)).toBe("\nBrisa: hi\n       there\n       friend\n\n");
  });

  it("does not count colour codes toward the width", () => {
    const line = `${CYAN}You:${RESET} hello`;
    expect(wrap(line, 10, 0)).toBe(line);
  });

  it("keeps a coloured line coloured on every row it spans", () => {
    const out = wrap(`${YELLOW}Owner's phone: AC stopped cooling${RESET}`, 22, 15);
    const rows = out.split("\n");
    expect(rows.map(plain)).toEqual(["Owner's phone: AC", "               stopped", "               cooling"]);
    for (const row of rows) {
      expect(row).toContain(YELLOW);
      expect(row.endsWith(RESET)).toBe(true);
    }
  });

  it("counts characters, not bytes, so Spanish accents fit where they should", () => {
    const out = wrap("¿En qué le puedo ayudar? Ñandú", 12, 0);
    expect(out).toBe("¿En qué le\npuedo\nayudar?\nÑandú");
    expect(visibleLength("¿En qué le")).toBe(10);
  });

  it("keeps a trailing space, so a prompt still leaves room for the answer", () => {
    expect(wrap(`${CYAN}You:${RESET} `, 92, 0)).toBe(`${CYAN}You:${RESET} `);
  });

  it("does nothing when there is no width to wrap to", () => {
    const long = "a ".repeat(100).trim();
    expect(wrap(long, 0, 0)).toBe(long);
    expect(wrap(long, Number.NaN, 0)).toBe(long);
  });

  it("drops the indent rather than overflow when the indent leaves no room", () => {
    for (const row of rowsOf(wrap("Owner's phone: one two three", 10, 15))) expect([...row].length).toBeLessThanOrEqual(10);
  });
});
