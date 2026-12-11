import type { Lang } from "../i18n/index.js";

/**
 * A document's `updated:` date (YYYY-MM-DD) in words: "December 5, 2026" / "5 de diciembre de 2026".
 * Read and printed in UTC, so the day never moves with the time zone of the machine that builds the site.
 * Anything that is not a real YYYY-MM-DD throws, so a typo fails the build instead of printing "Invalid Date".
 */
export function formatUpdated(iso: string, lang: Lang): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  const d = m === null ? new Date(NaN) : new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
  if (m === null || Number.isNaN(d.getTime()) || d.getUTCMonth() !== Number(m[2]) - 1 || d.getUTCDate() !== Number(m[3])) {
    throw new Error(`legal: bad date "${iso}", expected YYYY-MM-DD`);
  }
  return new Intl.DateTimeFormat(lang === "es" ? "es-US" : "en-US", { dateStyle: "long", timeZone: "UTC" }).format(d);
}

/** The attributes `labelTables` adds, so a test can take them off again and compare with the document as written. */
export const TABLE_MARKUP = / (?:role="(?:table|rowgroup|row|columnheader|cell)"|scope="col"|data-label="[^"]*")/g;

/**
 * Gives each table in a rendered document what a phone needs to show it as stacked blocks:
 * every `td` gets `data-label` from its column's `th` text, and every part gets its table role, because some browsers
 * drop the table roles once CSS changes `display`. Markup only: the document's words never change.
 * A body row with more cells than the header has would leave a value with no label, so it throws.
 */
export function labelTables(html: string): string {
  return html.replace(/<table>([\s\S]*?)<\/table>/g, (_all, inner: string) => {
    const head = /<thead>([\s\S]*?)<\/thead>/.exec(inner)?.[1] ?? "";
    const labels = [...head.matchAll(/<th\b[^>]*>([\s\S]*?)<\/th>/g)].map((x) => x[1]!.replace(/<[^>]+>/g, "").replace(/"/g, "&quot;").trim());
    if (labels.length === 0) throw new Error("legal: a table with no header row");
    const rows = inner
      .replace(/<(thead|tbody)>/g, '<$1 role="rowgroup">')
      .replace(/<th\b([^>]*)>/g, '<th$1 role="columnheader" scope="col">')
      .replace(/<tr>([\s\S]*?)<\/tr>/g, (_r, cells: string) => {
        let i = 0;
        const out = cells.replace(/<td\b([^>]*)>/g, (_c, attrs: string) => {
          const label = labels[i++];
          if (label === undefined) throw new Error(`legal: a table row has more cells than its ${labels.length} headers`);
          return `<td${attrs} data-label="${label}" role="cell">`;
        });
        return `<tr role="row">${out}</tr>`;
      });
    return `<table role="table">${rows}</table>`;
  });
}
