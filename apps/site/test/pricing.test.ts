import { describe, expect, it } from "vitest";
import { en } from "../src/i18n/en.js";
import { es } from "../src/i18n/es.js";

describe("pricing copy", () => {
  it("has every section", () => { for (const k of ["pricing.title", "pricing.overage.title", "pricing.topups.title", "pricing.dfy.title", "pricing.own.title", "pricing.specialist.title", "pricing.anchor"] as const) expect(en[k]).toBeTruthy(); });
  it("templates carry placeholders, never figures", () => {
    for (const d of [en, es]) for (const [k, v] of Object.entries(d)) if (k.startsWith("pricing.")) expect(/\$\d|\d¢|\b(99|990|199|149|200|400)\b/.test(v), k).toBe(false);
  });
  it("anchor sentence has its three slots", () => { for (const d of [en, es]) for (const s of ["{low}", "{high}", "{minutes}"]) expect(d["pricing.anchor"]).toContain(s); });
  it("headline promises canceling, never 'no contract': the yearly plan is prepaid", () => {
    expect(en["pricing.title"]).toBe("Simple pricing. Cancel anytime.");
    expect(es["pricing.title"]).toBe("Precios simples. Cancele cuando quiera.");
    for (const d of [en, es]) for (const [k, v] of Object.entries(d)) expect(/no contract|sin contrato/i.test(v), k).toBe(false);
  });
  it("past-limit copy matches the call-handling code: backup only if set, else the message and a text, urgent press", () => {
    for (const d of [en, es]) for (const k of ["pricing.overage.body", "faq.minutes.a"] as const) {
      expect(/no AI|sin IA/i.test(d[k]), k).toBe(false);
      expect(d[k], k).toContain("911");
      expect(d[k], k).toMatch(/backup phone if you set one|respaldo si usted tiene uno/);
      expect(d[k], k).toMatch(/text for each missed call|mensaje de texto por cada llamada perdida/);
      expect(d[k], k).toMatch(/press a key|oprimir una tecla/);
    }
  });
  it("ring-first mode never rings the backup past the limit, and the copy says so", () => {
    for (const k of ["pricing.overage.body", "faq.minutes.a"] as const) {
      expect(en[k], k).toContain("If not, or if your own phone rings first, callers hear");
      expect(es[k], k).toContain("Si no, o si su propio teléfono suena primero, el cliente escucha");
    }
  });
  it("self-serve forwards your number, Own Number moves it: the two never share a name", () => {
    expect(en["pricing.self.f3"]).toBe("Keep your number. Just forward your calls.");
    expect(es["pricing.self.f3"]).toBe("Conserve su número. Solo desvíe sus llamadas.");
    expect(en["pricing.own.body"]).toBe("{price} a month, {minutes} minutes. Move your number to SARVVIS and text customers from it.");
    expect(es["pricing.own.body"]).toBe("{price} al mes, {minutes} minutos. Traiga su número a SARVVIS y envíe mensajes de texto desde él.");
    for (const d of [en, es]) expect(/own number|propio número/i.test(d["pricing.self.f3"])).toBe(false);
  });
  it("the trial answer matches billing: charged when the trial ends, except the monthly setup fee at signup", () => {
    expect(en["faq.trial.a"]).toBe("No. Your card is charged when the trial ends, unless you cancel before. The one exception: done-for-you setup on monthly ({fee}, one time) is charged when you sign up.");
    expect(es["faq.trial.a"]).toBe("No. Se cobra a su tarjeta cuando termina la prueba, a menos que cancele antes. La única excepción: la instalación hecha por nosotros con plan mensual ({fee}, una sola vez) se cobra al registrarse.");
  });
});
