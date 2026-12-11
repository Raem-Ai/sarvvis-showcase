import type { Lang } from "../i18n/index.js";
type Line = { who: "desk" | "caller"; text: string; reveals?: 1 | 2 | 3 | 4 | 5 };
type Call = { lines: Line[]; caught: { caller: string; needs: string; address: string; urgency: string; status: string }; text: string };

// The real urgent path (a baby at home is a vulnerable person), no time window anywhere.
// `text` has the shape of the real urgent alert: English half, " / ", Spanish half, one text.
// Each half names the kind by the pack's own label in that language. The problem is in the caller's words.
export const SAMPLE_CALL: Record<Lang, Call> = {
  en: {
    lines: [
      { who: "desk", text: "Thanks for calling Cool Breeze AC, this is the front desk. How can I help?" },
      { who: "caller", text: "Hi, my AC stopped cooling and I have a baby at home.", reveals: 2 },
      { who: "desk", text: "I'm sorry. Let's get this to the owner fast. What's your name?" },
      { who: "caller", text: "Maria Lopez.", reveals: 1 },
      { who: "desk", text: "Thanks, Maria. What's the address?" },
      { who: "caller", text: "1200 Example Avenue.", reveals: 3 },
      { who: "desk", text: "Got it. Is the baby at home with you right now?" },
      { who: "caller", text: "Yes, she's right here with me.", reveals: 4 },
      { who: "desk", text: "I've marked this urgent and sent it to the owner right away, with your number. Anything else?", reveals: 5 },
      { who: "caller", text: "No, thank you!" },
    ],
    caught: { caller: "Maria Lopez", needs: "AC not cooling, baby at home", address: "1200 Example Ave", urgency: "Urgent", status: "Request #1042 filed" },
    text: "URGENT job (No AC in the heat), request #1042: Maria Lopez, 1200 Example Ave. AC stopped cooling, baby at home. Call +13055550142. / URGENTE (Sin aire acondicionado con calor), solicitud #1042: Maria Lopez, 1200 Example Ave. AC stopped cooling, baby at home. Llame al +13055550142.",
  },
  es: {
    lines: [
      { who: "desk", text: "Gracias por llamar a Cool Breeze AC, le atiende la recepción. ¿En qué puedo ayudarle?" },
      { who: "caller", text: "Hola, el aire dejó de enfriar y tengo un bebé en casa.", reveals: 2 },
      { who: "desk", text: "Lo siento. Vamos a avisarle al dueño rápido. ¿Cuál es su nombre?" },
      { who: "caller", text: "María López.", reveals: 1 },
      { who: "desk", text: "Gracias, María. ¿Cuál es la dirección?" },
      { who: "caller", text: "1200 Example Avenue.", reveals: 3 },
      { who: "desk", text: "Entendido. ¿El bebé está con usted en casa ahora?" },
      { who: "caller", text: "Sí, está aquí conmigo.", reveals: 4 },
      { who: "desk", text: "Lo marqué como urgente y se lo envié al dueño de inmediato, con su número. ¿Algo más?", reveals: 5 },
      { who: "caller", text: "No, ¡gracias!" },
    ],
    caught: { caller: "María López", needs: "El aire no enfría, bebé en casa", address: "1200 Example Ave", urgency: "Urgente", status: "Solicitud #1042 registrada" },
    text: "URGENT job (No AC in the heat), request #1042: María López, 1200 Example Ave. El aire no enfría, bebé en casa. Call +13055550142. / URGENTE (Sin aire acondicionado con calor), solicitud #1042: María López, 1200 Example Ave. El aire no enfría, bebé en casa. Llame al +13055550142.",
  },
};
