import { describe, expect, it } from "vitest";
import { HEROES, PHONE_CARD_RATIO, PHONE_ZOOM_CAP } from "../src/content/heroes.js";
import { phoneSizes } from "../src/lib/hero-phone.js";
import { MONEY } from "./money.js";

describe("hero set", () => {
  it("12 photos, 6 per theme", () => { expect(HEROES).toHaveLength(12); expect(HEROES.filter((h) => h.mood === "dark").map((h) => h.n)).toEqual([1, 3, 4, 5, 7, 8]); });
  it("three Spanish calls per theme", () => {
    expect(HEROES.filter((h) => h.mood === "dark" && h.callLang === "es").map((h) => h.n)).toEqual([1, 3, 8]);
    expect(HEROES.filter((h) => h.mood === "light" && h.callLang === "es").map((h) => h.n)).toEqual([2, 10, 11]);
  });
  it("never claims booking or a live call", () => {
    for (const h of HEROES) expect(/\b(booked|book it|you're set|live|en vivo|agendado|reservado)\b/i.test(`${h.q} ${h.a}`), String(h.n)).toBe(false);
  });
  // A check of the built pages, kept in the private repo, strips <script> blocks, so the card text of photos 2 to 12
  // (it rides in the hero-data JSON) is never scanned there. This test runs its money and slot patterns on the source.
  it("card text carries no price and no unfilled {slot}", () => {
    for (const h of HEROES) for (const s of [h.q, h.a, h.label.en, h.label.es]) {
      expect(s.match(MONEY), `photo ${h.n}: ${s}`).toBeNull();
      expect(/\{\w+\}/.test(s), `photo ${h.n}: ${s}`).toBe(false);
    }
  });

  // On phones the photo is a card with the call over its lower part, so each photo carries its own crop.
  it("every photo has a phone frame, in range, zoom no higher than the sharpness cap", () => {
    expect(PHONE_ZOOM_CAP).toBeGreaterThanOrEqual(1);
    for (const h of HEROES) {
      const f = h.phone;
      expect(f, `photo ${h.n}`).toBeDefined();
      for (const v of [f.x, f.y]) { expect(Number.isFinite(v), `photo ${h.n}`).toBe(true); expect(v, `photo ${h.n}`).toBeGreaterThanOrEqual(0); expect(v, `photo ${h.n}`).toBeLessThanOrEqual(100); }
      expect(f.zoom, `photo ${h.n}`).toBeGreaterThanOrEqual(1);
      expect(f.zoom, `photo ${h.n}`).toBeLessThanOrEqual(PHONE_ZOOM_CAP);
    }
  });
});

describe("phone sizes", () => {
  // Written out by hand, not re-computed: 2560 x 1448 photo, 6:7 card, 16 px gutters, 400 px column from 481 to 640.
  // The column width is rounded up: 400 x 7/6 x 2560/1448 = 825.05, so 826.
  it("pins the exact sizes for zoom 1, 1.06 and the 1.12 cap", () => {
    expect(phoneSizes(2560 / 1448, 1)).toBe("(max-width: 480px) calc(206.3vw - 66px), (max-width: 640px) 826px, 100vw");
    expect(phoneSizes(2560 / 1448, 1.06)).toBe("(max-width: 480px) calc(218.6vw - 70px), (max-width: 640px) 875px, 100vw");
    expect(phoneSizes(2560 / 1448, PHONE_ZOOM_CAP)).toBe("(max-width: 480px) calc(231.0vw - 74px), (max-width: 640px) 925px, 100vw");
  });
  // From the geometry instead: a card (viewport - 32) wide and 7/6 as tall draws the photo at its height x aspect x zoom.
  it("matches the drawn width of the photo at 320, 375 and 430 px, and the capped column at 600", () => {
    const parse = (s: string) => {
      const m = /^\(max-width: 480px\) calc\(([\d.]+)vw - (\d+)px\), \(max-width: 640px\) (\d+)px, 100vw$/.exec(s);
      if (!m) throw new Error(`unexpected sizes: ${s}`);
      return { vw: Number(m[1]), px: Number(m[2]), cap: Number(m[3]) };
    };
    for (const h of HEROES) {
      const z = parse(phoneSizes(2560 / 1448, h.phone.zoom));
      for (const vp of [320, 375, 430]) {
        const drawn = (vp - 32) * (7 / 6) * (2560 / 1448) * h.phone.zoom;
        expect(Math.abs(z.vw * vp / 100 - z.px - drawn), `photo ${h.n} at ${vp}`).toBeLessThanOrEqual(1);
      }
      const drawn600 = 400 * (7 / 6) * (2560 / 1448) * h.phone.zoom;
      expect(z.cap, `photo ${h.n} at 600`).toBeGreaterThanOrEqual(drawn600);
      expect(z.cap - drawn600, `photo ${h.n} at 600`).toBeLessThan(1);
    }
  });
});

describe("phone pool", () => {
  it("photo 6 is the only photo kept off phones", () => {
    expect(HEROES.filter((h) => h.onPhone === false).map((h) => h.n)).toEqual([6]);
  });
  it("every theme keeps at least 4 photos on phones", () => {
    for (const mood of ["dark", "light"] as const) expect(HEROES.filter((h) => h.mood === mood && h.onPhone !== false).length, mood).toBeGreaterThanOrEqual(4);
  });
});
