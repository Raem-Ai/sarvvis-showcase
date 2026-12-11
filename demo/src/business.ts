import { readFileSync } from "node:fs";

export const DAYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"] as const;
export type Day = (typeof DAYS)[number];
export type Hours = readonly [open: string, close: string];

/** Everything the front desk knows about the business. Edit business.json and the answers change with it. */
export interface Business {
  name: string;
  assistantName: string;
  greeting: { en: string; es: string };
  timezone: string;
  hours: Record<Day, Hours | null>;
  services: string[];
  serviceArea: string[];
  fees: { name: string; amount: string }[];
  phone: string;
  email: string;
  urgentWhen: string[];
}

const HHMM = /^([01]\d|2[0-3]):[0-5]\d$/;

export function parseBusiness(raw: unknown): Business {
  const o = (typeof raw === "object" && raw !== null ? raw : {}) as Record<string, unknown>;
  const fail = (field: string, why: string): never => {
    throw new Error(`business.json: ${field} ${why}`);
  };
  const text = (v: unknown, field: string): string => (typeof v === "string" && v.trim() !== "" ? v : fail(field, "must be a non-empty string"));
  const list = (v: unknown, field: string): string[] =>
    Array.isArray(v) && v.length > 0 ? v.map((x, i) => text(x, `${field}[${i}]`)) : fail(field, "must be a non-empty list of strings");

  const timezone = text(o.timezone, "timezone");
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: timezone });
  } catch {
    fail("timezone", `is not a time zone: ${timezone}`);
  }
  const greeting = (typeof o.greeting === "object" && o.greeting !== null ? o.greeting : {}) as Record<string, unknown>;
  const rawHours = (typeof o.hours === "object" && o.hours !== null ? o.hours : {}) as Record<string, unknown>;
  const hours = Object.fromEntries(
    DAYS.map((d) => {
      const v = rawHours[d];
      if (v === null) return [d, null];
      if (!Array.isArray(v) || v.length !== 2 || !v.every((t) => typeof t === "string" && HHMM.test(t)) || v[0] >= v[1]) {
        fail(`hours.${d}`, 'must be null or ["HH:MM", "HH:MM"] with the opening time first');
      }
      const [open, close] = v as [string, string];
      return [d, [open, close] as const];
    }),
  ) as Record<Day, Hours | null>;
  if (!Array.isArray(o.fees)) fail("fees", "must be a list");
  const fees = (o.fees as unknown[]).map((f, i) => {
    const r = (typeof f === "object" && f !== null ? f : {}) as Record<string, unknown>;
    return { name: text(r.name, `fees[${i}].name`), amount: text(r.amount, `fees[${i}].amount`) };
  });
  return {
    name: text(o.name, "name"),
    assistantName: text(o.assistantName, "assistantName"),
    greeting: { en: text(greeting.en, "greeting.en"), es: text(greeting.es, "greeting.es") },
    timezone,
    hours,
    services: list(o.services, "services"),
    serviceArea: list(o.serviceArea, "serviceArea"),
    fees,
    phone: text(o.phone, "phone"),
    email: text(o.email, "email"),
    urgentWhen: list(o.urgentWhen, "urgentWhen"),
  };
}

export function loadBusiness(path: string): Business {
  return parseBusiness(JSON.parse(readFileSync(path, "utf8")));
}
