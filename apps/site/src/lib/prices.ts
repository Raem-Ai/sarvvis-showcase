import { DEFAULT_MINUTES_LIMIT, OVERAGE_RATE_WORDS, PLANS, RESERVE_MONTHS, SETUP_FEE_CENTS, TOP_UP_CENTS, TOP_UP_SIZES, TRIAL_DAYS, trialOffered } from "@raem/shared";
import { ANCHOR } from "../content/anchor.js";

function need<T>(v: T | null, what: string): T { if (v === null) throw new Error(`prices: ${what} is not on the price list`); return v; }
export const money = (cents: number): string => `$${(cents / 100).toLocaleString("en-US", { minimumFractionDigits: cents % 100 ? 2 : 0, maximumFractionDigits: 2 })}`;
const dollars = (n: number): string => money(n * 100);

export const PRICES = {
  selfServe: { monthly: dollars(need(PLANS.tier1.priceMonthly, "tier1 monthly")), annual: dollars(need(PLANS.tier1.priceAnnual, "tier1 annual")), minutes: need(PLANS.tier1.includedMinutes, "tier1 minutes") },
  ownNumber: { monthly: dollars(need(PLANS.tier2.priceMonthly, "tier2 monthly")), annual: dollars(need(PLANS.tier2.priceAnnual, "tier2 annual")), minutes: need(PLANS.tier2.includedMinutes, "tier2 minutes") },
  trialDays: TRIAL_DAYS,
  overage: OVERAGE_RATE_WORDS,
  overageLimitDefault: DEFAULT_MINUTES_LIMIT,
  topUps: TOP_UP_SIZES.map((m) => ({ minutes: m, monthly: money(TOP_UP_CENTS.monthly[m]), annual: money(TOP_UP_CENTS.annual[m]) })),
  reserveMonths: RESERVE_MONTHS,
  setupFee: money(SETUP_FEE_CENTS),
  /** Read from the billing code, never assumed: does a yearly done-for-you purchase get the free trial? */
  trialWithAnnualDoneForYou: trialOffered({}, "tier1", { doneForYou: true, interval: "annual" }),
  anchor: { low: dollars(ANCHOR.low), high: dollars(ANCHOR.high), minutes: ANCHOR.minutes },
} as const;

export function allowedMoney(): Set<string> {
  const p = PRICES;
  return new Set([p.selfServe.monthly, p.selfServe.annual, p.ownNumber.monthly, p.ownNumber.annual, p.setupFee, p.overage,
    p.anchor.low, p.anchor.high, ...p.topUps.flatMap((t) => [t.monthly, t.annual])]);
}
