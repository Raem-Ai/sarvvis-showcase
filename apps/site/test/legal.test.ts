import { describe, expect, it } from "vitest";
import { TRIAL_DAYS, VERBAL_CONSENT_EN, VERBAL_CONSENT_ES } from "@raem/shared";
import { en } from "../src/i18n/en.js";
import { es } from "../src/i18n/es.js";
import { loadDoc, type DocName } from "../src/lib/legal.js";
import { formatUpdated, labelTables, TABLE_MARKUP } from "../src/lib/legal-view.js";

const DOCS = ["about", "privacy", "terms", "texting", "cancel", "guarantee"] as const satisfies readonly DocName[];
const CASES = DOCS.flatMap((name) => (["en", "es"] as const).map((lang) => [name, lang] as const));

describe("site documents", () => {
  it.each(DOCS)("%s exists in both languages with a title and date", (n) => {
    for (const lang of ["en", "es"] as const) { const d = loadDoc(n, lang); expect(d.title).toBeTruthy(); expect(d.updated).toMatch(/^\d{4}-\d{2}-\d{2}$/); expect(d.html.length).toBeGreaterThan(50); }
  });
  it.each(DOCS)("%s leaves no {{TOKEN}} and no front-matter key in the page", (n) => {
    for (const lang of ["en", "es"] as const) { const h = loadDoc(n, lang).html; expect(h).not.toContain("{{"); expect(h).not.toMatch(/title:|updated:/); }
  });
  // An HTML comment in a document never reaches a page or its source.
  it.each(CASES)("%s.%s: no comment", (name, lang) => {
    const h = loadDoc(name, lang).html;
    expect(h).not.toContain("<!--");
  });
  it("texting consent quotes the words the agent says", () => {
    expect(loadDoc("texting", "en").html).toContain(VERBAL_CONSENT_EN);
    expect(loadDoc("texting", "es").html).toContain(VERBAL_CONSENT_ES);
    expect(loadDoc("texting", "en").html).not.toContain("{{VERBAL_CONSENT}}");
    expect(loadDoc("texting", "es").html).not.toContain("{{VERBAL_CONSENT}}");
  });
  it("the guarantee's trial length comes from @raem/shared", () => {
    for (const lang of ["en", "es"] as const) expect(loadDoc("guarantee", lang).html).toContain(String(TRIAL_DAYS));
  });
  it("a missing document throws with its path", () => expect(() => loadDoc("guarantee", "xx" as "en")).toThrow("legal: missing src/content/legal/guarantee.xx.md"));
  it("each page has a search description of 50 to 170 characters", () => {
    for (const d of [en, es]) for (const k of ["meta.about.description", "meta.privacy.description", "meta.terms.description", "meta.texting.description"] as const) {
      expect(d[k].length, k).toBeGreaterThanOrEqual(50);
      expect(d[k].length, k).toBeLessThanOrEqual(170);
    }
  });
  it("the date line has its slot", () => { for (const d of [en, es]) expect(d["legal.updated"]).toContain("{date}"); });
  // The agent asks in its own words, so the site never promises "exact words".
  it("no description promises exact words, says SARVVIS AI, or uses a long dash", () => {
    for (const d of [en, es]) for (const k of ["meta.about.description", "meta.privacy.description", "meta.terms.description", "meta.texting.description", "legal.updated"] as const) {
      expect(d[k], k).not.toMatch(/exact|exactas/i);
      expect(d[k], k).not.toMatch(/SARVVIS AI\b/);
      expect(d[k], k).not.toMatch(/[–—]/);
    }
  });
});

// The date reads in words, from the document's YYYY-MM-DD, and never moves a day with the reader's time zone.
describe("the date line in words", () => {
  const zones = ["UTC", "Pacific/Honolulu", "America/New_York", "Asia/Tokyo", "Pacific/Kiritimati"];
  const before = process.env.TZ;
  it.each(zones)("2026-01-01 is January 1 in both languages, with the clock in %s", (tz) => {
    process.env.TZ = tz;
    try {
      expect(formatUpdated("2026-01-01", "en")).toBe("January 1, 2026");
      expect(formatUpdated("2026-01-01", "es")).toBe("1 de enero de 2026");
      expect(formatUpdated("2026-12-31", "en")).toBe("December 31, 2026");
      expect(formatUpdated("2026-12-05", "es")).toBe("5 de diciembre de 2026");
    } finally { if (before === undefined) delete process.env.TZ; else process.env.TZ = before; }
  });
  it("a date that is not YYYY-MM-DD fails loudly instead of printing Invalid Date", () => {
    for (const bad of ["", "2026-13-01", "2026-02-30", "Dec 5 2026", "2026-1-1"]) expect(() => formatUpdated(bad, "en"), bad).toThrow(/legal: bad date/);
  });
  it("every document's date formats in both languages", () => {
    for (const n of DOCS) for (const lang of ["en", "es"] as const) expect(formatUpdated(loadDoc(n, lang).updated, lang)).toMatch(lang === "en" ? /^[A-Z][a-z]+ \d{1,2}, \d{4}$/ : /^\d{1,2} de [a-z]+ de \d{4}$/);
  });
});

// The About page's one contact line comes from the dictionaries, with a slot for the address.
describe("the founder's contact line", () => {
  it("reads as approved, with the address slot", () => {
    expect(en["about.contact"]).toBe("Email me at {email}.");
    expect(es["about.contact"]).toBe("Escríbame a {email}.");
  });
});

// Tables stack on phones, each value under its column's name. Markup only, never the document's words.
describe("table labels", () => {
  const sample = '<p>a</p>\n<table>\n<thead>\n<tr>\n<th>Name</th>\n<th>Gets &quot;this&quot;</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>x <strong>y</strong></td>\n<td>z</td>\n</tr>\n</tbody></table>\n';
  it("labels each cell from its column and sets the table roles", () => {
    const h = labelTables(sample);
    expect(h).toContain('<table role="table">');
    expect(h).toContain('<thead role="rowgroup">');
    expect(h).toContain('<tbody role="rowgroup">');
    expect(h.match(/<tr role="row">/g)).toHaveLength(2);
    expect(h).toContain('<th role="columnheader" scope="col">Name</th>');
    expect(h).toContain('<td data-label="Name" role="cell">x <strong>y</strong></td>');
    expect(h).toContain('<td data-label="Gets &quot;this&quot;" role="cell">z</td>');
  });
  it("changes nothing else: take the added attributes off and the document is as written", () => {
    expect(labelTables(sample).replace(TABLE_MARKUP, "")).toBe(sample);
    for (const n of DOCS) for (const lang of ["en", "es"] as const) {
      const h = loadDoc(n, lang).html;
      expect(labelTables(h).replace(TABLE_MARKUP, ""), `${n}.${lang}`).toBe(h);
    }
  });
  it.each(["en", "es"] as const)("privacy.%s: every provider row has three labelled cells", (lang) => {
    const h = labelTables(loadDoc("privacy", lang).html);
    const heads = [...h.matchAll(/<th\b[^>]*>([\s\S]*?)<\/th>/g)].map((x) => x[1]);
    expect(heads).toHaveLength(3);
    const rows = [...h.matchAll(/<tbody\b[^>]*>([\s\S]*?)<\/tbody>/g)].flatMap((b) => [...b[1]!.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/g)]);
    expect(rows.length).toBeGreaterThanOrEqual(10);
    for (const r of rows) expect([...r[1]!.matchAll(/<td\b[^>]*data-label="([^"]*)"/g)].map((x) => x[1])).toEqual(heads);
  });
  it("a row with more cells than headers fails loudly", () => {
    expect(() => labelTables("<table>\n<thead>\n<tr>\n<th>A</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>1</td>\n<td>2</td>\n</tr>\n</tbody></table>")).toThrow(/more cells/);
  });
});
