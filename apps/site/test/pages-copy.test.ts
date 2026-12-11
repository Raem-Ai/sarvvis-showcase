import { describe, expect, it } from "vitest";
import { en } from "../src/i18n/en.js";
import { es } from "../src/i18n/es.js";

describe("page copy", () => {
  it("home services", () => { for (const k of ["hs.title", "hs.sub", "hs.urgent.title", "hs.urgent.1", "hs.urgent.2", "hs.urgent.3"] as const) expect(en[k]).toBeTruthy(); });
  it("how it works has a detail per step", () => { for (const k of ["steps.1.more", "steps.2.more", "steps.3.more", "steps.4.more"] as const) expect(en[k]).toBeTruthy(); });
  it("faq", () => { for (const k of ["faq.ai.q", "faq.ai.a", "faq.number.q", "faq.number.a", "faq.minutes.q", "faq.minutes.a", "faq.cancel.q", "faq.spanish.q", "faq.spanish.a", "faq.learn.q", "faq.learn.a"] as const) expect(en[k]).toBeTruthy(); });
  it("each page has a search description of 50 to 170 characters", () => {
    for (const d of [en, es]) for (const k of ["meta.hs.description", "meta.hiw.description", "meta.faq.description"] as const) {
      expect(d[k].length, k).toBeGreaterThanOrEqual(50);
      expect(d[k].length, k).toBeLessThanOrEqual(170);
    }
  });
  it("the copy matches the product, word for word", () => {
    const pins: Record<string, [string, string]> = {
      "steps.1.more": [
        "When you start your trial, you pick monthly or yearly and add your card. Yearly with done-for-you setup starts paid, with no trial.",
        "Cuando empieza su prueba, usted elige mensual o anual y agrega su tarjeta. El plan anual con instalación incluida se paga desde el primer día, sin prueba.",
      ],
      "steps.2.more": [
        "Enter your website, or your Google listing's name if you have no site. Later you can upload a price list or menu. You review what SARVVIS learned and fix anything before it answers a call.",
        "Escriba su sitio web, o el nombre de su perfil de Google si no tiene sitio. Después puede subir una lista de precios o un menú. Usted revisa lo que SARVVIS aprendió y corrige lo que haga falta antes de que conteste una llamada.",
      ],
      "steps.4.more": [
        "Every call starts with a short notice that it may be recorded and answered by an automated assistant. You see the full transcript in your console.",
        "Cada llamada empieza con un aviso corto de que puede ser grabada y atendida por un asistente automatizado. Usted ve la transcripción completa en su consola.",
      ],
      "hs.visit": [
        "Callers can ask for a visit window. You get a text and confirm it from the link.",
        "Los clientes pueden pedir un horario de visita. Usted recibe un mensaje de texto y lo confirma desde el enlace.",
      ],
      // The rulebook says it is automated when a caller asks.
      "faq.ai.a": [
        "Yes. Every call starts with a short notice that the call may be answered by an automated assistant. If a caller asks, SARVVIS says so.",
        "Sí. Cada llamada empieza con un aviso corto de que la llamada puede ser atendida por un asistente automatizado. Si el cliente pregunta, SARVVIS se lo dice.",
      ],
    };
    for (const [k, [e, s]] of Object.entries(pins)) {
      expect(en[k as keyof typeof en], k).toBe(e);
      expect(es[k as keyof typeof es], k).toBe(s);
    }
  });
});
