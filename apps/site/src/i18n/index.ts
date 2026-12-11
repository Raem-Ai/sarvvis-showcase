import { en, type Key } from "./en.js";
import { es } from "./es.js";
export type Lang = "en" | "es";
export type { Key };
const DICTS: Record<Lang, Record<Key, string>> = { en, es };
export const t = (lang: Lang, key: Key): string => DICTS[lang][key];
export const otherLang = (lang: Lang): Lang => (lang === "en" ? "es" : "en");
export function localePath(lang: Lang, path: string): string {
  if (lang === "en") return path;
  return path === "/" ? "/es" : `/es${path}`;
}
/** Puts values into `{slot}` placeholders. An unknown slot stays visible. */
export const fill = (s: string, vars: Record<string, string | number>): string =>
  s.replace(/\{(\w+)\}/g, (_m, k: string) => String(vars[k] ?? `{${k}}`));
