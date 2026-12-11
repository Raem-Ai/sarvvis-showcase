import type Anthropic from "@anthropic-ai/sdk";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { FALLBACK_REPLY, FrontDesk } from "../src/agent.js";
import { loadBusiness } from "../src/business.js";
import { message, ScriptedModel, text, toolUse } from "../src/scripted.js";
import { createToolbox, TOOL_DEFINITIONS } from "../src/tools.js";

const business = loadBusiness(fileURLToPath(new URL("../business.json", import.meta.url)));
const MARIA = { caller_name: "Maria Lopez", callback_number: "+13055550142", address: "42 Coral Lane", problem: "AC stopped cooling, baby at home" };

function setup(responses: Anthropic.Message[], maxToolRounds?: number) {
  const model = new ScriptedModel(responses);
  const alerts: string[] = [];
  const toolbox = createToolbox(business, { ownerPhone: (t) => alerts.push(t) });
  const desk = new FrontDesk({ client: model, model: "test-model", system: "SYSTEM", toolbox, maxToolRounds });
  return { model, alerts, desk };
}
const results = (m: Anthropic.MessageParam) => m.content as Anthropic.ToolResultBlockParam[];

describe("FrontDesk", () => {
  it("sends the model, the system prompt, the tools and the caller's words", async () => {
    const t = setup([message([text("Hello!")])]);
    expect(await t.desk.reply("Hi")).toBe("Hello!");
    const req = t.model.requests[0]!;
    expect(req.model).toBe("test-model");
    expect(req.system).toBe("SYSTEM");
    expect(req.tools).toEqual(TOOL_DEFINITIONS);
    expect(req.messages).toEqual([{ role: "user", content: "Hi" }]);
  });

  it("runs a tool, answers with its tool_use_id, and keeps the text of every round", async () => {
    const t = setup([message([text("Let me file that."), toolUse("tu_1", "file_request", MARIA)]), message([text("Request #1042 is in.")])]);
    expect(await t.desk.reply("My AC is out")).toBe("Let me file that.\nRequest #1042 is in.");
    expect(t.model.requests[1]!.messages.at(-1)).toEqual({
      role: "user",
      content: [{ type: "tool_result", tool_use_id: "tu_1", content: "Request #1042 filed. Read the number back to the caller." }],
    });
  });

  it("answers two tool calls in one message", async () => {
    const t = setup([message([toolUse("tu_1", "file_request", MARIA), toolUse("tu_2", "check_hours", {})]), message([text("Done.")])]);
    await t.desk.reply("x");
    const last = t.model.requests[1]!.messages.at(-1)!;
    expect(last.role).toBe("user");
    expect(results(last).map((b) => b.tool_use_id)).toEqual(["tu_1", "tu_2"]);
  });

  it("marks a failed tool as an error", async () => {
    const t = setup([message([toolUse("tu_1", "flag_urgent", { request_number: 99, reason: "x" })]), message([text("Sorry.")])]);
    await t.desk.reply("x");
    expect(results(t.model.requests[1]!.messages.at(-1)!)[0]!.is_error).toBe(true);
    expect(t.alerts).toEqual([]);
  });

  it("stops after end_conversation without another model call", async () => {
    const t = setup([message([text("Goodbye!"), toolUse("tu_1", "end_conversation", {})])]);
    expect(await t.desk.reply("bye")).toBe("Goodbye!");
    expect(t.desk.ended).toBe(true);
    expect(t.model.requests).toHaveLength(1);
  });

  it("gives the fallback line when the model keeps calling tools", async () => {
    const loop = Array.from({ length: 4 }, (_, i) => message([toolUse(`tu_${i}`, "check_hours", {})]));
    const t = setup(loop, 2);
    expect(await t.desk.reply("x")).toBe(FALLBACK_REPLY);
    expect(t.model.requests).toHaveLength(3);
  });

  it("gives the fallback line when the model returns no text (a refusal, for example)", async () => {
    const t = setup([message([], "end_turn")]);
    expect(await t.desk.reply("x")).toBe(FALLBACK_REPLY);
  });

  it("drops a tool call cut off by max_tokens, so the next turn stays valid", async () => {
    const t = setup([message([toolUse("tu_1", "check_hours", {})], "max_tokens"), message([text("Hi again.")])]);
    expect(await t.desk.reply("first")).toBe(FALLBACK_REPLY);
    await t.desk.reply("second");
    expect(t.model.requests[1]!.messages).toEqual([{ role: "user", content: "first" }, { role: "user", content: "second" }]);
  });
});
