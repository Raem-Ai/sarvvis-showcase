import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { loadBusiness } from "../src/business.js";
import { createToolbox, hoursStatus, TOOL_DEFINITIONS } from "../src/tools.js";

const business = loadBusiness(fileURLToPath(new URL("../business.json", import.meta.url)));
const MARIA = { caller_name: "Maria Lopez", callback_number: "+13055550142", address: "42 Coral Lane", problem: "AC stopped cooling, baby at home." };

function box() {
  const alerts: string[] = [];
  return { alerts, tb: createToolbox(business, { ownerPhone: (t) => alerts.push(t) }) };
}

describe("the five tools", () => {
  it("are exactly these five", () =>
    expect(TOOL_DEFINITIONS.map((t) => t.name)).toEqual(["take_message", "file_request", "check_hours", "flag_urgent", "end_conversation"]));
  it("file_request numbers requests from 1042", () => {
    const { tb } = box();
    expect(tb.run("file_request", MARIA).content).toContain("#1042");
    expect(tb.run("file_request", MARIA).content).toContain("#1043");
    expect(tb.requests.map((r) => r.number)).toEqual([1042, 1043]);
  });
  it("flag_urgent sends the owner's phone the alert text", () => {
    const { tb, alerts } = box();
    tb.run("file_request", MARIA);
    const r = tb.run("flag_urgent", { request_number: 1042, reason: "No AC in the heat" });
    expect(r.isError).toBeUndefined();
    expect(alerts).toEqual(["URGENT job (No AC in the heat), request #1042: Maria Lopez, 42 Coral Lane. AC stopped cooling, baby at home. Call +13055550142."]);
  });
  it("flag_urgent refuses a request that was never filed, and alerts no one", () => {
    const { tb, alerts } = box();
    expect(tb.run("flag_urgent", { request_number: 7, reason: "x" }).isError).toBe(true);
    expect(alerts).toEqual([]);
  });
  it("names the missing fields so the model can ask for them", () => {
    const r = box().tb.run("file_request", { caller_name: "Maria Lopez" });
    expect(r.isError).toBe(true);
    expect(r.content).toContain("callback_number, address, problem");
  });
  it("take_message keeps the message", () => {
    const { tb } = box();
    expect(tb.run("take_message", { caller_name: "Ana", callback_number: "+13055550150", message: "Call me about a tune-up." }).content).toContain("M1");
    expect(tb.messages).toHaveLength(1);
  });
  it("end_conversation ends", () => expect(box().tb.run("end_conversation", {}).ended).toBe(true));
  it("an unknown tool is an error", () => expect(box().tb.run("launch_rocket", {}).isError).toBe(true));
});

describe("check_hours (the business is in America/New_York; 2026-12-14 is a Monday)", () => {
  it("is open on a Monday morning", () => expect(hoursStatus(business, new Date("2026-12-14T15:00:00Z"))).toBe("Open now, until 18:00 today."));
  it("after closing points to tomorrow", () =>
    expect(hoursStatus(business, new Date("2026-12-14T23:30:00Z"))).toBe("Closed now. Next opening: tomorrow at 08:00."));
  it("before opening points to today", () =>
    expect(hoursStatus(business, new Date("2026-12-14T11:00:00Z"))).toBe("Closed now. Next opening: today at 08:00."));
  it("a Saturday afternoon skips the closed Sunday", () =>
    expect(hoursStatus(business, new Date("2026-12-19T19:00:00Z"))).toBe("Closed now. Next opening: Monday at 08:00."));
  it("the tool reads the clock it is given", () =>
    expect(createToolbox(business, { now: () => new Date("2026-12-14T15:00:00Z") }).run("check_hours", {}).content).toBe("Open now, until 18:00 today."));
});
