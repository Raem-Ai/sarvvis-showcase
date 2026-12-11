import { marked } from "marked";
import { TRIAL_DAYS, VERBAL_CONSENT_EN, VERBAL_CONSENT_ES } from "@raem/shared";
import type { Lang } from "../i18n/index.js";

export type DocName = "about" | "privacy" | "terms" | "texting" | "cancel" | "guarantee";

// Read at build time by Vite, in Vitest and in astro build alike (never node:fs relative to
// import.meta.url, which points into the bundle once astro build runs). Keys look like "../content/legal/guarantee.en.md".
const FILES = import.meta.glob("../content/legal/*.md", { query: "?raw", import: "default", eager: true }) as Record<string, string>;

/** A site document. Front matter: only `title:` and `updated:` are read; other keys are ignored, never rendered. */
export function loadDoc(name: DocName, lang: Lang): { title: string; updated: string; html: string } {
  const raw = FILES[`../content/legal/${name}.${lang}.md`];
  if (raw === undefined) throw new Error(`legal: missing src/content/legal/${name}.${lang}.md`);
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(raw);
  if (m === null) throw new Error(`legal: no front matter in src/content/legal/${name}.${lang}.md`);
  const meta: Record<string, string> = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = /^(\w+):\s*(.*)$/.exec(line);
    if (kv !== null) meta[kv[1]] = kv[2].trim();
  }
  const body = m[2]
    // HTML comments never reach a page or its source. Stripped first, so a token or a price inside a comment is never
    // filled or rendered.
    .replace(/<!--[\s\S]*?-->/g, "")
    .replaceAll("{{VERBAL_CONSENT}}", lang === "es" ? VERBAL_CONSENT_ES : VERBAL_CONSENT_EN)
    .replaceAll("{{TRIAL_DAYS}}", String(TRIAL_DAYS)); // the trial length is never typed in a document
  return { title: meta.title ?? "", updated: meta.updated ?? "", html: marked.parse(body, { async: false }) as string };
}
