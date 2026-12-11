import Anthropic from "@anthropic-ai/sdk";
import { readFileSync, writeFileSync } from "node:fs";
import { createInterface } from "node:readline/promises";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { FrontDesk, type ModelClient } from "./agent.js";
import { loadBusiness } from "./business.js";
import { CastRecorder } from "./recorder.js";
import { buildSystemPrompt, type Lang } from "./rulebook.js";
import { clipCallerLines, playbackResponses, ScriptedModel } from "./scripted.js";
import { createToolbox } from "./tools.js";
import { visibleLength, wrap } from "./wrap.js";

export const DEFAULT_MODEL = "claude-sonnet-5-5";
const STYLE = { dim: "\x1b[2m", caller: "\x1b[36m", alert: "\x1b[1;33m", reset: "\x1b[0m" };

async function main(): Promise<void> {
  const { values } = parseArgs({ options: { playback: { type: "boolean", default: false }, script: { type: "string" }, record: { type: "string" } } });
  const business = loadBusiness(process.env.SARVVIS_DEMO_BUSINESS ?? fileURLToPath(new URL("../business.json", import.meta.url)));
  const model = process.env.SARVVIS_DEMO_MODEL?.trim() || DEFAULT_MODEL;
  const cast = values.record === undefined ? null : new CastRecorder();
  // Every line is word-wrapped before it is written, so a long reply breaks between words, never inside one. A
  // recording wraps to its own window; a live terminal to its width; piped output is left alone.
  const width = cast?.width ?? (process.stdout.isTTY ? process.stdout.columns : 0);
  const write = (s: string): void => {
    process.stdout.write(s);
    cast?.out(s);
  };
  /** Shows text wrapped to the window. `label` is the speaker label, so continuation rows line up under the text. */
  const show = (s: string, label = ""): void => write(wrap(s, width, visibleLength(label)));

  let client: ModelClient;
  if (values.playback) client = new ScriptedModel(playbackResponses());
  else {
    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (apiKey === undefined || apiKey.trim() === "") {
      process.stderr.write("Set ANTHROPIC_API_KEY first (see .env.example), or run `npm run demo -- --playback` to watch a scripted call with no key.\n");
      process.exitCode = 1;
      return;
    }
    const sdk = new Anthropic({ apiKey });
    client = { messages: { create: (params) => sdk.messages.create(params) } };
  }

  const scripted = values.playback ? clipCallerLines() : values.script !== undefined ? (JSON.parse(readFileSync(values.script, "utf8")) as string[]) : null;
  const rl = scripted === null ? createInterface({ input: process.stdin, output: process.stdout }) : null;
  const closed = new AbortController();
  rl?.on("close", () => closed.abort());
  const ask = async (prompt: string, label = ""): Promise<string | null> => {
    const indent = visibleLength(label);
    const shownPrompt = wrap(prompt, width, indent);
    if (scripted !== null) {
      const line = scripted.shift();
      if (line === undefined) return null;
      // The scripted answer is typed after the prompt, so it wraps as one line with it.
      const full = wrap(prompt + line, width, indent);
      const typed = full.startsWith(shownPrompt) ? full.slice(shownPrompt.length) : line;
      write(shownPrompt);
      process.stdout.write(`${typed}\n`);
      cast?.type(typed);
      cast?.out("\n");
      return line;
    }
    try {
      return await rl!.question(shownPrompt, { signal: closed.signal });
    } catch {
      return null;
    }
  };

  // One row in the recorded 92-column window: the clip is the README's hero image and a wrapped banner breaks it.
  show(`${STYLE.dim}SARVVIS demo: ${business.name}. ${values.playback ? "Scripted playback, no model called." : `Model: ${model}.`}${STYLE.reset}\n\n`);
  const choice = await ask("Press 1 for English. Para español, oprima 2: ");
  if (choice === null) {
    rl?.close();
    return;
  }
  const lang: Lang = choice.trim() === "2" ? "es" : "en";
  const toolbox = createToolbox(business, {
    ownerPhone: (alert) => {
      cast?.wait(0.6);
      show(`\n${STYLE.alert}Owner's phone: ${alert}${STYLE.reset}\n`, "Owner's phone: ");
    },
  });
  const desk = new FrontDesk({ client, model, system: buildSystemPrompt(business, lang), toolbox });
  const speaker = `${business.assistantName}: `;
  show(`\n${speaker}${business.greeting[lang]}\n\n`, speaker);
  const you = lang === "es" ? "Usted" : "You";
  while (!desk.ended) {
    const line = await ask(`${STYLE.caller}${you}:${STYLE.reset} `, `${you}: `);
    if (line === null) break;
    if (line.trim() === "") continue;
    cast?.wait(0.9);
    const reply = await desk.reply(line);
    show(`\n${speaker}${reply}\n\n`, speaker);
  }
  rl?.close();
  if (cast !== null && values.record !== undefined) {
    cast.wait(2.5);
    cast.out(STYLE.reset);
    writeFileSync(values.record, cast.toString());
  }
}

main().catch((error: unknown) => {
  if (error instanceof Anthropic.AuthenticationError) process.stderr.write("The API refused that key. Check ANTHROPIC_API_KEY.\n");
  else if (error instanceof Anthropic.RateLimitError) process.stderr.write("Rate limited by the API. Wait a minute and try again.\n");
  else if (error instanceof Anthropic.APIError) process.stderr.write(`The API returned an error: ${error.message}\n`);
  else process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
  process.exitCode = 1;
});
