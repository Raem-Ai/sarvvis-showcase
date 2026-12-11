import { describe, expect, it } from "vitest";
import { CastRecorder } from "../src/recorder.js";

const events = (c: CastRecorder) => c.toString().trim().split("\n").slice(1).map((l) => JSON.parse(l));

describe("CastRecorder", () => {
  it("writes an asciicast v2 header with no time stamp and no environment", () =>
    expect(JSON.parse(new CastRecorder().toString().split("\n")[0]!)).toEqual({ version: 2, width: 92, height: 30 }));
  it("tells the demo how wide its window is, so lines can be wrapped to fit it", () => {
    expect(new CastRecorder().width).toBe(92);
    expect(new CastRecorder(40, 10).width).toBe(40);
  });
  it("keeps a virtual clock and turns newlines into terminal line ends", () => {
    const c = new CastRecorder();
    c.out("a\n");
    c.wait(1.5);
    c.out("b");
    expect(events(c)).toEqual([[0, "o", "a\r\n"], [1.5, "o", "b"]]);
  });
  it("types one character per event", () => {
    const c = new CastRecorder();
    c.type("hi", 0.1);
    expect(events(c)).toEqual([[0.1, "o", "h"], [0.2, "o", "i"]]);
  });
});
