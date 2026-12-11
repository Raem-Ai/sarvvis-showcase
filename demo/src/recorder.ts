/**
 * Writes an asciicast v2 recording (docs.asciinema.org) on a virtual clock, so a slow model reply never shows up as a
 * long pause. The header carries only the terminal size: no time stamp, no environment.
 */
export class CastRecorder {
  private t = 0;
  private readonly lines: string[];

  /** The window's width in columns. The demo wraps its lines to this, so the clip never breaks a row mid-word. */
  readonly width: number;

  constructor(width = 92, height = 30) {
    this.width = width;
    this.lines = [JSON.stringify({ version: 2, width, height })];
  }

  wait(seconds: number): void {
    this.t += seconds;
  }

  out(text: string): void {
    this.lines.push(JSON.stringify([Number(this.t.toFixed(3)), "o", text.replace(/\r?\n/g, "\r\n")]));
  }

  type(text: string, perChar = 0.045): void {
    for (const ch of text) {
      this.wait(perChar);
      this.out(ch);
    }
  }

  toString(): string {
    return `${this.lines.join("\n")}\n`;
  }
}
