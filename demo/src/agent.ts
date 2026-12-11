import type Anthropic from "@anthropic-ai/sdk";
import { TOOL_DEFINITIONS, type Toolbox } from "./tools.js";

/** The one method the front desk needs. The real SDK client fits it through a one-line wrapper; the tests pass a fake. */
export interface ModelClient {
  messages: { create(params: Anthropic.MessageCreateParamsNonStreaming): Promise<Anthropic.Message> };
}

export interface FrontDeskOptions {
  client: ModelClient;
  model: string;
  system: string;
  toolbox: Toolbox;
  maxToolRounds?: number;
  maxTokens?: number;
}

export const FALLBACK_REPLY = "Sorry, I can't help with that here. I can take a message for the owner.";

export class FrontDesk {
  ended = false;
  private readonly history: Anthropic.MessageParam[] = [];

  constructor(private readonly o: FrontDeskOptions) {}

  /** One caller turn: send it, run every tool the model asks for, and return everything the desk said. */
  async reply(callerText: string): Promise<string> {
    this.history.push({ role: "user", content: callerText });
    const said: string[] = [];
    const rounds = this.o.maxToolRounds ?? 8;
    for (let round = 0; round <= rounds; round++) {
      const response = await this.o.client.messages.create({
        model: this.o.model,
        max_tokens: this.o.maxTokens ?? 4096,
        system: this.o.system,
        tools: TOOL_DEFINITIONS,
        messages: this.history,
      });
      const uses = response.content.filter((b): b is Anthropic.ToolUseBlock => b.type === "tool_use");
      // Cut off in the middle of a tool call: keep none of it, so the next turn's history stays valid.
      if (response.stop_reason !== "tool_use" && uses.length > 0) return FALLBACK_REPLY;
      this.history.push({ role: "assistant", content: response.content });
      said.push(
        ...response.content
          .filter((b): b is Anthropic.TextBlock => b.type === "text")
          .map((b) => b.text.trim())
          .filter((t) => t !== ""),
      );
      if (uses.length === 0) return said.length > 0 ? said.join("\n") : FALLBACK_REPLY;
      const results: Anthropic.ToolResultBlockParam[] = uses.map((u) => {
        const r = this.o.toolbox.run(u.name, u.input);
        if (r.ended === true) this.ended = true;
        return r.isError === true
          ? { type: "tool_result", tool_use_id: u.id, content: r.content, is_error: true }
          : { type: "tool_result", tool_use_id: u.id, content: r.content };
      });
      if (this.ended) return said.length > 0 ? said.join("\n") : "Goodbye.";
      this.history.push({ role: "user", content: results });
    }
    return FALLBACK_REPLY;
  }
}
