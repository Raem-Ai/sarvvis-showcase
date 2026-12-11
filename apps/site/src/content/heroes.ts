/**
 * The phone crop, used only at 640 px and narrower, where the photo is a card with the call over its lower part.
 * x and y (0 to 100, percent) are the point of the photo that sits at the same point of the card; zoom (1 to
 * PHONE_ZOOM_CAP) grows the photo from that point. y matters only when zoom is above 1: y 100 crops the top away and
 * lifts the person, which is how the photos with the person low in the frame keep the face above the bubbles.
 */
export type PhoneFrame = { x: number; y: number; zoom: number };
/**
 * onPhone: false keeps a photo out of the pool at 640 px and narrower. Photo 6 only: its worker is
 * low and small in the frame, so behind the call he cannot be seen, and a sharp zoom cannot lift him. Left out, it is true.
 */
export type Hero = { n: number; mood: "dark" | "light"; callLang: "en" | "es"; label: { en: string; es: string }; business: string; q: string; a: string; focus: string; phone: PhoneFrame; onPhone?: boolean };

/** The phone card is 6:7 (width to height), near the approved 4:5 but short enough that the trial button fits a 390 x 844 screen in Spanish. */
export const PHONE_CARD_RATIO = 6 / 7;
/**
 * The most a phone crop may zoom. The photos are 2560 px wide; at 430 px wide and 3x, a 6:7 card shows about 1.03
 * source pixels per screen pixel at zoom 1, so past this the photo turns soft (the floor is 0.9).
 */
export const PHONE_ZOOM_CAP = 1.12;
export const HEROES: readonly Hero[] = [
  { n: 1, mood: "dark", callLang: "es", label: { en: "AC and heating", es: "Aire acondicionado" }, business: "Cool Breeze AC", q: "Se me dañó el aire y tengo un bebé en casa.", a: "Entiendo, es urgente. Le aviso al dueño ahora mismo. ¿Cuál es la dirección?", focus: "50% 50%", phone: { x: 94, y: 50, zoom: 1 } },
  { n: 3, mood: "dark", callLang: "es", label: { en: "Any business", es: "Cualquier negocio" }, business: "Rivera Plumbing", q: "¿Estoy hablando con una persona?", a: "Soy el asistente automatizado de Rivera Plumbing. Le tomo el mensaje y el dueño lo recibe enseguida.", focus: "50% 50%", phone: { x: 93, y: 50, zoom: 1 } },
  { n: 4, mood: "dark", callLang: "en", label: { en: "Offices", es: "Oficinas" }, business: "Bayside Dental", q: "Can I move my cleaning to Friday?", a: "I'll pass that to the office right now so they can confirm a time. Can I get your name?", focus: "50% 50%", phone: { x: 90, y: 50, zoom: 1 } },
  { n: 5, mood: "dark", callLang: "en", label: { en: "After hours", es: "Fuera de horario" }, business: "Sunset Realty", q: "I saw the house on 8th Street. Is it still available?", a: "I'll send your question to the agent right now. Can I get your name?", focus: "50% 50%", phone: { x: 82, y: 100, zoom: PHONE_ZOOM_CAP } },
  { n: 7, mood: "dark", callLang: "en", label: { en: "Plumbing", es: "Plomería" }, business: "Pipe Pros", q: "Water is pouring out under my sink!", a: "That's urgent. I'm alerting the owner right now. What's the address?", focus: "50% 50%", phone: { x: 85, y: 100, zoom: 1.06 } },
  { n: 8, mood: "dark", callLang: "es", label: { en: "Auto repair", es: "Taller mecánico" }, business: "Taller Gómez", q: "¿Mi carro va a estar listo mañana?", a: "Le dejo el mensaje al taller ahora mismo para que le confirmen. ¿A nombre de quién está el carro?", focus: "50% 50%", phone: { x: 95, y: 100, zoom: PHONE_ZOOM_CAP } },
  { n: 2, mood: "light", callLang: "es", label: { en: "Salons", es: "Salones" }, business: "Salón Bella", q: "¿Tienen cita mañana a las 10?", a: "Le paso su pedido al salón para que le confirmen la hora. ¿Me da su nombre?", focus: "50% 50%", phone: { x: 100, y: 50, zoom: 1 } },
  { n: 6, mood: "light", callLang: "en", label: { en: "Home services", es: "Servicios para el hogar" }, business: "Sunny Plumbing", q: "Water is coming out under my sink.", a: "I can request a visit for you. Which morning works best?", focus: "50% 50%", phone: { x: 90, y: 100, zoom: PHONE_ZOOM_CAP }, onPhone: false },
  { n: 9, mood: "light", callLang: "en", label: { en: "Landscaping", es: "Jardinería" }, business: "Green Coast Lawn", q: "How much to trim my hedges every two weeks?", a: "I'll get your details to the owner for a quote. What's the address?", focus: "50% 50%", phone: { x: 100, y: 50, zoom: 1 } },
  { n: 10, mood: "light", callLang: "es", label: { en: "Pool service", es: "Piscinas" }, business: "Blue Wave Pools", q: "Mi piscina se puso verde después de la tormenta.", a: "Le pido una visita al técnico. ¿Qué mañana le queda mejor?", focus: "50% 50%", phone: { x: 100, y: 50, zoom: 1 } },
  { n: 11, mood: "light", callLang: "es", label: { en: "Cafes", es: "Cafeterías" }, business: "Café La Esquina", q: "¿Hacen pedidos para una oficina de 20 personas?", a: "Le paso su pedido a la dueña ahora mismo. ¿Para qué día y hora lo necesita?", focus: "50% 50%", phone: { x: 100, y: 50, zoom: 1 } },
  { n: 12, mood: "light", callLang: "en", label: { en: "Dental", es: "Dental" }, business: "Coral Smile Dental", q: "Are you taking new patients this week?", a: "I'll pass your request to the office so they can call you back with a time. Can I get your name?", focus: "70% 50%", phone: { x: 93, y: 100, zoom: PHONE_ZOOM_CAP } },
];
