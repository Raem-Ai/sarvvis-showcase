import { readFileSync } from "node:fs";
import type Anthropic from "@anthropic-ai/sdk";
import type { ModelClient } from "./agent.js";

/** A model that plays back fixed responses, one per call, and keeps a copy of every request. No key, no spend. */
export class ScriptedModel implements ModelClient {
  readonly requests: Anthropic.MessageCreateParamsNonStreaming[] = [];
  private next = 0;

  constructor(private readonly responses: readonly Anthropic.Message[]) {}

  readonly messages = {
    create: async (params: Anthropic.MessageCreateParamsNonStreaming): Promise<Anthropic.Message> => {
      this.requests.push(structuredClone(params));
      const response = this.responses[this.next];
      this.next += 1;
      if (response === undefined) throw new Error(`ScriptedModel: no scripted response for call ${this.next}`);
      return response;
    },
  };
}

export const text = (t: string) => ({ type: "text", text: t, citations: null }) as Anthropic.TextBlock;
export const toolUse = (id: string, name: string, input: Record<string, unknown>) => ({ type: "tool_use", id, name, input }) as Anthropic.ToolUseBlock;

export function message(content: Anthropic.ContentBlock[], stopReason?: Anthropic.StopReason): Anthropic.Message {
  return {
    id: "msg_scripted",
    type: "message",
    role: "assistant",
    model: "scripted",
    content,
    stop_reason: stopReason ?? (content.some((b) => b.type === "tool_use") ? "tool_use" : "end_turn"),
    stop_sequence: null,
    usage: { input_tokens: 0, output_tokens: 0 },
  } as unknown as Anthropic.Message;
}

/** The caller's side of the urgent AC call: the language menu answer first, then one line per turn. */
export function clipCallerLines(): string[] {
  const lines: unknown = JSON.parse(readFileSync(new URL("../clip/urgent-ac.json", import.meta.url), "utf8"));
  if (!Array.isArray(lines) || !lines.every((l) => typeof l === "string")) throw new Error("clip/urgent-ac.json must be a list of strings");
  return lines as string[];
}

/** The front desk's side of the same call, for --playback. */
export function playbackResponses(): Anthropic.Message[] {
  return [
    message([text("I'm sorry, that sounds hard with a baby at home. Can I get your name and the address?")]),
    message([text("Thank you, Maria. What's the best number to call you back?")]),
    message([toolUse("tu_1", "file_request", { caller_name: "Maria Lopez", callback_number: "+13055550142", address: "42 Coral Lane", problem: "AC stopped cooling, baby at home" })]),
    message([toolUse("tu_2", "flag_urgent", { request_number: 1042, reason: "No AC in the heat" })]),
    message([text("I filed request #1042 and flagged it as urgent, so the owner has it on their phone now. Someone will call you shortly at that number. Anything else?")]),
    message([text("You're welcome, Maria. Help is on the way."), toolUse("tu_3", "end_conversation", {})]),
  ];
}
