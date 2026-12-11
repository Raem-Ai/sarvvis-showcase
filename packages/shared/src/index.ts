/**
 * The few values the SARVVIS website reads, as plain data. In the private product they come from the billing
 * contract; a private test keeps these equal to it. The support address is a placeholder.
 */
export type PlanId = "tier1" | "tier2" | "tier4";
export type BillingInterval = "monthly" | "annual";

export interface Plan {
  label: string;
  /** null: quoted per customer, so there is no number to show. */
  priceMonthly: number | null;
  priceAnnual: number | null;
  includedMinutes: number | null;
  selfServe: boolean;
}

export const PLANS: Readonly<Record<PlanId, Plan>> = {
  tier1: { label: "Self-serve", priceMonthly: 99, priceAnnual: 990, includedMinutes: 200, selfServe: true },
  tier2: { label: "Own Number", priceMonthly: 199, priceAnnual: 1990, includedMinutes: 400, selfServe: false },
  tier4: { label: "Talk to a Specialist", priceMonthly: null, priceAnnual: null, includedMinutes: null, selfServe: false },
};

export const TRIAL_DAYS = 14;
export const OVERAGE_RATE_WORDS = "49.5¢";
export const DEFAULT_MINUTES_LIMIT = 100;
export const TOP_UP_SIZES = [100, 200, 500] as const;
export type TopUpSize = (typeof TOP_UP_SIZES)[number];
/** Unused top-up minutes last this many months from purchase. */
export const RESERVE_MONTHS = 12;
export const TOP_UP_CENTS: Readonly<Record<BillingInterval, Readonly<Record<TopUpSize, number>>>> = {
  monthly: { 100: 4200, 200: 8300, 500: 20700 },
  annual: { 100: 3900, 200: 7800, 500: 19500 },
};
/** Done-for-you setup: free with a yearly plan, this one-time fee with a monthly plan. */
export const SETUP_FEE_CENTS = 14_900;

export const SUPPORT_EMAIL = "hello@example.com";
export const VERBAL_CONSENT_EN = "May I text you a link to book a time?";
export const VERBAL_CONSENT_ES = "¿Puedo enviarle por mensaje de texto un enlace para reservar una hora?";

export interface TrialPurchase { doneForYou?: boolean; interval?: BillingInterval }

/** Whether a purchase starts with the free trial: never for a quote, once per business, never yearly with done-for-you setup. */
export function trialOffered(b: { trialEndsAt?: unknown; planStatus?: unknown }, plan: PlanId, buy?: TrialPurchase): boolean {
  if (buy?.doneForYou === true && buy.interval === "annual") return false;
  return plan !== "tier4" && typeof b.trialEndsAt !== "number" && b.planStatus !== "canceled";
}
