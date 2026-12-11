import type Anthropic from "@anthropic-ai/sdk";
import { DAYS, type Business, type Day } from "./business.js";

export interface ToolOutcome { content: string; isError?: boolean; ended?: boolean }
export interface FiledRequest { number: number; callerName: string; callbackNumber: string; address: string; problem: string }
export interface TakenMessage { id: string; callerName: string; callbackNumber: string; message: string }
export interface Toolbox {
  run(name: string, input: unknown): ToolOutcome;
  readonly requests: readonly FiledRequest[];
  readonly messages: readonly TakenMessage[];
}
export interface ToolboxOptions { now?: () => Date; ownerPhone?: (alert: string) => void; firstRequestNumber?: number }

const STRING = { type: "string" } as const;

/** The five pretend tools. They keep everything in memory; nothing leaves the terminal. */
export const TOOL_DEFINITIONS: Anthropic.Tool[] = [
  {
    name: "take_message",
    description: "Save a message for the owner. Use it when the caller only wants to leave word, or asks something the business facts do not answer.",
    input_schema: { type: "object", properties: { caller_name: STRING, callback_number: STRING, message: STRING }, required: ["caller_name", "callback_number", "message"], additionalProperties: false },
  },
  {
    name: "file_request",
    description: "File a service request for a visit. Returns the request number to read back to the caller.",
    input_schema: {
      type: "object",
      properties: { caller_name: STRING, callback_number: STRING, address: STRING, problem: { type: "string", description: "The problem in the caller's words, one short sentence." } },
      required: ["caller_name", "callback_number", "address", "problem"],
      additionalProperties: false,
    },
  },
  {
    name: "check_hours",
    description: "Whether the business is open right now, and when it opens next.",
    input_schema: { type: "object", properties: {}, additionalProperties: false },
  },
  {
    name: "flag_urgent",
    description: "Send the owner's phone an urgent alert about a request you already filed. Use it when the job matches a line in urgentWhen.",
    input_schema: {
      type: "object",
      properties: { request_number: { type: "integer" }, reason: { type: "string", description: "A few words, for example: No AC in the heat" } },
      required: ["request_number", "reason"],
      additionalProperties: false,
    },
  },
  {
    name: "end_conversation",
    description: "Close the conversation after you have said goodbye.",
    input_schema: { type: "object", properties: {}, additionalProperties: false },
  },
];

const LONG: Record<Day, string> = { sun: "Sunday", mon: "Monday", tue: "Tuesday", wed: "Wednesday", thu: "Thursday", fri: "Friday", sat: "Saturday" };
const minutesOf = (hhmm: string) => Number(hhmm.slice(0, 2)) * 60 + Number(hhmm.slice(3, 5));

/** Open or closed at `at`, in the business's own time zone. */
export function hoursStatus(b: Business, at: Date): string {
  const parts = new Intl.DateTimeFormat("en-US", { timeZone: b.timezone, weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(at);
  const part = (type: Intl.DateTimeFormatPartTypes) => parts.find((p) => p.type === type)?.value ?? "";
  const today = DAYS.indexOf(part("weekday").toLowerCase() as Day);
  const now = Number(part("hour")) * 60 + Number(part("minute"));
  const open = b.hours[DAYS[today]!];
  if (open && now >= minutesOf(open[0]) && now < minutesOf(open[1])) return `Open now, until ${open[1]} today.`;
  for (let i = 0; i <= 7; i++) {
    const day = DAYS[(today + i) % 7]!;
    const h = b.hours[day];
    if (!h || (i === 0 && now >= minutesOf(h[0]))) continue;
    return `Closed now. Next opening: ${i === 0 ? "today" : i === 1 ? "tomorrow" : LONG[day]} at ${h[0]}.`;
  }
  return "Closed now, and no opening hours are listed.";
}

/** The text the owner's phone gets. */
export const urgentAlert = (r: FiledRequest, reason: string) =>
  `URGENT job (${reason}), request #${r.number}: ${r.callerName}, ${r.address}. ${r.problem.replace(/[.\s]+$/, "")}. Call ${r.callbackNumber}.`;

export function createToolbox(b: Business, opts: ToolboxOptions = {}): Toolbox {
  const now = opts.now ?? (() => new Date());
  const ownerPhone = opts.ownerPhone ?? ((alert: string) => void process.stdout.write(`Owner's phone: ${alert}\n`));
  let next = opts.firstRequestNumber ?? 1042;
  const requests: FiledRequest[] = [];
  const messages: TakenMessage[] = [];
  const field = (o: Record<string, unknown>, key: string): string | null => {
    const v = o[key];
    return typeof v === "string" && v.trim() !== "" ? v.trim() : null;
  };
  const missing = (o: Record<string, unknown>, keys: string[]): ToolOutcome => ({
    content: `Missing: ${keys.filter((k) => field(o, k) === null).join(", ")}. Ask the caller.`,
    isError: true,
  });
  return {
    requests,
    messages,
    run(name, input) {
      const o = (typeof input === "object" && input !== null ? input : {}) as Record<string, unknown>;
      switch (name) {
        case "take_message": {
          const callerName = field(o, "caller_name");
          const callbackNumber = field(o, "callback_number");
          const message = field(o, "message");
          if (callerName === null || callbackNumber === null || message === null) return missing(o, ["caller_name", "callback_number", "message"]);
          const id = `M${messages.length + 1}`;
          messages.push({ id, callerName, callbackNumber, message });
          return { content: `Message ${id} saved for the owner.` };
        }
        case "file_request": {
          const callerName = field(o, "caller_name");
          const callbackNumber = field(o, "callback_number");
          const address = field(o, "address");
          const problem = field(o, "problem");
          if (callerName === null || callbackNumber === null || address === null || problem === null) {
            return missing(o, ["caller_name", "callback_number", "address", "problem"]);
          }
          const request: FiledRequest = { number: next, callerName, callbackNumber, address, problem };
          next += 1;
          requests.push(request);
          return { content: `Request #${request.number} filed. Read the number back to the caller.` };
        }
        case "check_hours":
          return { content: hoursStatus(b, now()) };
        case "flag_urgent": {
          const request = requests.find((r) => r.number === Number(o.request_number));
          if (request === undefined) return { content: `No request #${String(o.request_number)} was filed in this conversation. File it first.`, isError: true };
          const reason = field(o, "reason");
          if (reason === null) return missing(o, ["reason"]);
          ownerPhone(urgentAlert(request, reason));
          return { content: `The owner's phone has the urgent alert for request #${request.number}.` };
        }
        case "end_conversation":
          return { content: "Conversation closed.", ended: true };
        default:
          return { content: `Unknown tool: ${name}.`, isError: true };
      }
    },
  };
}
