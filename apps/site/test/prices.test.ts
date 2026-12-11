import { describe, expect, it } from "vitest";
import { PLANS, TOP_UP_CENTS, TRIAL_DAYS } from "@raem/shared";
import { allowedMoney, money, PRICES } from "../src/lib/prices.js";

describe("prices come from the checkout's list", () => {
  it("formats cents", () => { expect(money(4200)).toBe("$42"); expect(money(14_900)).toBe("$149"); expect(money(4250)).toBe("$42.50"); });
  it("self-serve", () => {
    expect(PRICES.selfServe.monthly).toBe(`$${PLANS.tier1.priceMonthly}`);
    expect(PRICES.selfServe.annual).toBe(`$${PLANS.tier1.priceAnnual!.toLocaleString("en-US")}`);
    expect(PRICES.selfServe.minutes).toBe(PLANS.tier1.includedMinutes);
  });
  it("'two months free' stays true: the yearly price is ten monthly payments", () => expect(PLANS.tier1.priceAnnual).toBe(PLANS.tier1.priceMonthly! * 10));
  it("own number is the tier2 entry", () => expect(PRICES.ownNumber.monthly).toBe(`$${PLANS.tier2.priceMonthly}`));
  it("trial days", () => expect(PRICES.trialDays).toBe(TRIAL_DAYS));
  it("top-ups, both intervals", () => {
    expect(PRICES.topUps.map((t) => t.minutes)).toEqual([100, 200, 500]);
    expect(PRICES.topUps[0].monthly).toBe(money(TOP_UP_CENTS.monthly[100]));
    expect(PRICES.topUps[2].annual).toBe(money(TOP_UP_CENTS.annual[500]));
  });
  it("setup fee", () => expect(PRICES.setupFee).toBe("$149"));
  it("allowed money covers every price and the anchor, nothing else", () => {
    const a = allowedMoney();
    for (const s of ["$99", "$990", "$199", "$1,990", "$149", "$349", "$720", "49.5¢"]) expect(a.has(s), s).toBe(true);
    expect(a.has("$50")).toBe(false); // a price that is not on this site
  });
});
