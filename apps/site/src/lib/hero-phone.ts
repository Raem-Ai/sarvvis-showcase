import { PHONE_CARD_RATIO } from "../content/heroes.js";

/** Space either side of the phone card, in px (the hero's side padding at 640 px and narrower). Hero.astro hands it to
 * its CSS as --phone-gutter, so the sizes below and the layout read one number. */
export const PHONE_GUTTER = 16;
/** From 481 to 640 px the phone column (and so the card) is this wide, centred (Hero.astro, as
 * --phone-col). 400, not 440, because at 440 the Spanish trial button fell below a 600 x 900
 * screen. */
export const PHONE_COLUMN_MAX = 400;

/**
 * The hero photo's `sizes`. At 640 px and narrower the photo fills a card as a cover crop, so it is drawn at
 * the card's height times the photo's shape, times the zoom: that width is what the browser must fetch for, or the
 * zoomed crop turns soft on 2x and 3x screens. Up to 480 px the card is 100vw minus the gutters; from 481 to 640 it is
 * the 400 px column; above 640 the photo is full width again. Pixel widths round up, so the file is never too small.
 */
export function phoneSizes(photoAspect: number, zoom: number): string {
  const k = photoAspect / PHONE_CARD_RATIO * zoom;
  return `(max-width: 480px) calc(${(100 * k).toFixed(1)}vw - ${Math.round(2 * PHONE_GUTTER * k)}px), (max-width: 640px) ${Math.ceil(PHONE_COLUMN_MAX * k)}px, 100vw`;
}

/** The hero's photo data as the page ships it (Hero.astro's hero-data block). */
export type HeroPhoto = { srcset: string; src: string; sizes: string };
type Mood = "dark" | "light";
type PoolHero = { n: number; mood: Mood; onPhone?: boolean };
type FramedHero = PoolHero & { focus: string; phone: { x: number; y: number; zoom: number } };
export type HeroData<H extends FramedHero = FramedHero & { label: { en: string; es: string } }> = { lang: "en" | "es"; alt: string; photos: Record<string, HeroPhoto>; heroes: H[] };

/*
 * The functions below run in the browser twice over: bundled into the hero's module script, and copied as text with
 * toString() into the small inline script that starts the photo's download early (heroBoot). So each one uses only its
 * own arguments and browser globals, never anything else from this file or an import.
 */

/** The theme the visitor sees: the one they chose, or else the system's. */
export function currentMood(): Mood {
  const chosen = document.documentElement.dataset.theme;
  if (chosen === "light" || chosen === "dark") return chosen;
  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}
/** Last visit's photo, so this visit never repeats it. */
export function readLastHero(): number | null {
  try { const n = Number(localStorage.getItem("sarvvis-hero-last")); return Number.isInteger(n) && n > 0 ? n : null; } catch { return null; }
}
/** The photos a visit may pick from: the theme's set, less the photos kept off phones when on a phone. */
export function heroPool(heroes: readonly PoolHero[], mood: Mood, phone: boolean): number[] {
  return heroes.filter((h) => h.mood === mood && !(phone && h.onPhone === false)).map((h) => h.n);
}
/** Puts photo h on the stage: its crop, its alt text, then sizes and srcset before src, so the browser fetches one size once. */
export function showHeroPhoto(hero: HTMLElement, img: HTMLImageElement, h: FramedHero, p: HeroPhoto, alt: string): void {
  img.removeAttribute("data-loaded");
  // The crop (desktop focus and the phone frame) follows the photo.
  const stage = hero.querySelector<HTMLElement>("[data-hero-stage]");
  if (stage) {
    stage.style.setProperty("--hero-focus", h.focus);
    stage.style.setProperty("--phone-x", `${h.phone.x}%`);
    stage.style.setProperty("--phone-y", `${h.phone.y}%`);
    stage.style.setProperty("--phone-zoom", String(h.phone.zoom));
  }
  img.alt = alt;
  img.sizes = p.sizes;
  img.srcset = p.srcset;
  img.src = p.src;
  hero.dataset.photo = String(h.n);
  try { localStorage.setItem("sarvvis-hero-last", String(h.n)); } catch {}
}

export type HeroBootFns = {
  pickHero: (pool: readonly number[], last: number | null, rand: () => number) => number;
  fill: (s: string, vars: Record<string, string | number>) => string;
  currentMood: typeof currentMood; readLastHero: typeof readLastHero; heroPool: typeof heroPool; showHeroPhoto: typeof showHeroPhoto;
};
/**
 * Picks this visit's photo and starts its download while the page is still arriving. The bundled
 * module script waits for the whole page to be parsed, and an ordinary inline script waits for the style sheets; this
 * runs as an inline async module right after the img, which waits for neither. The module script then fills in the
 * call that belongs to the photo, and handles theme swaps. The words of the card are not touched here.
 */
export function heroBoot(f: HeroBootFns): void {
  const hero = document.querySelector<HTMLElement>("[data-hero]");
  const img = document.getElementById("hero-img") as HTMLImageElement | null;
  const dataEl = document.getElementById("hero-data");
  // An async script runs when it is ready, not at a set place in the page: on a fast line the module script can get
  // there first. Then it has picked already, and picking again would show a second photo (and download it).
  if (!hero || !img || !dataEl || hero.dataset.photo) return;
  const data = JSON.parse(dataEl.textContent ?? "{}") as HeroData;
  const loaded = () => img.setAttribute("data-loaded", "");
  img.addEventListener("load", loaded);
  img.addEventListener("error", loaded);
  const phone = window.matchMedia("(max-width: 640px)").matches;
  const n = f.pickHero(f.heroPool(data.heroes, f.currentMood(), phone), f.readLastHero(), Math.random);
  const h = data.heroes.find((x) => x.n === n) ?? data.heroes[0]!;
  f.showHeroPhoto(hero, img, h, data.photos[String(h.n)]!, f.fill(data.alt, { label: h.label[data.lang] }));
}

/**
 * The inline script's text: heroBoot with every function it calls written out, since an inline script cannot import.
 * pickHero and fill come in as arguments (from hero-pick.ts and the i18n module), so there is one copy of each.
 */
export function heroBootScript(pickHero: HeroBootFns["pickHero"], fill: HeroBootFns["fill"]): string {
  const fns = { pickHero, fill, currentMood, readLastHero, heroPool, showHeroPhoto };
  const body = Object.entries(fns).map(([k, fn]) => `${k}: ${fn.toString()}`).join(",\n");
  const s = `(${heroBoot.toString()})({\n${body}\n});`;
  if (/<\/script/i.test(s) || /\b__name\b/.test(s)) throw new Error("heroBootScript: the copied code cannot run inline");
  return s;
}
