/**
 * Word-wraps text for a terminal of a given width, so a long line breaks between words instead of wherever the
 * terminal (or the clip renderer) runs out of columns. Colour codes take no columns and carry over to every row a
 * coloured line spans. Widths count characters, not bytes, so accented Spanish letters count as one.
 */
const SGR = /^\x1b\[[0-9;]*m/;
const isReset = (code: string): boolean => code === "\x1b[0m" || code === "\x1b[m";

/** One visible character and the colour codes written just before it. */
interface Cell {
  pre: string;
  ch: string;
}

/** The number of terminal columns a string takes, colour codes left out. */
export function visibleLength(text: string): number {
  return [...text.replace(/\x1b\[[0-9;]*m/g, "")].length;
}

/**
 * Wraps each line of `text` to `width` columns. Rows after the first in a line start with `indent` spaces (a hanging
 * indent under a speaker label); if the indent leaves no room, it is dropped. A word longer than a whole row is the
 * only thing ever broken. A width that is not a positive number means "do not wrap".
 */
export function wrap(text: string, width: number, indent: number): string {
  if (!Number.isFinite(width) || width <= 0) return text;
  const hang = indent > 0 && indent < width ? indent : 0;
  return text
    .split("\n")
    .map((line) => wrapLine(line, width, hang))
    .join("\n");
}

function wrapLine(line: string, width: number, indent: number): string {
  // Split the line into visible characters, each carrying the colour codes in front of it.
  const cells: Cell[] = [];
  let pending = "";
  for (let i = 0; i < line.length; ) {
    const code = SGR.exec(line.slice(i));
    if (code !== null) {
      pending += code[0];
      i += code[0].length;
      continue;
    }
    const ch = String.fromCodePoint(line.codePointAt(i)!);
    cells.push({ pre: pending, ch });
    pending = "";
    i += ch.length;
  }
  if (cells.length <= width) return line;

  // Group into words and the runs of spaces between them.
  const tokens: { space: boolean; cells: Cell[] }[] = [];
  for (const cell of cells) {
    const space = cell.ch === " ";
    const last = tokens[tokens.length - 1];
    if (last !== undefined && last.space === space) last.cells.push(cell);
    else tokens.push({ space, cells: [cell] });
  }

  // Greedy fill. Spaces at a break are dropped, but any colour codes they carried are kept at the end of the row.
  const rows: { cells: Cell[]; tail: string }[] = [{ cells: [], tail: "" }];
  const row = () => rows[rows.length - 1]!;
  const room = () => (rows.length === 1 ? width : width - indent) - row().cells.length;
  const breakRow = () => rows.push({ cells: [], tail: "" });
  let gap: Cell[] = [];
  for (const token of tokens) {
    if (token.space) {
      gap = token.cells;
      continue;
    }
    let word = token.cells;
    if (gap.length + word.length <= room()) {
      row().cells.push(...gap, ...word);
      gap = [];
      continue;
    }
    const codes = gap.map((c) => c.pre).join("");
    gap = [];
    if (row().cells.length > 0) {
      row().tail += codes;
      breakRow();
    } else if (codes !== "") word = [{ pre: codes + word[0]!.pre, ch: word[0]!.ch }, ...word.slice(1)];
    while (word.length > room()) {
      const n = room();
      row().cells.push(...word.slice(0, n));
      word = word.slice(n);
      breakRow();
    }
    row().cells.push(...word);
  }
  // Trailing spaces stay when they fit (a prompt ends in one); otherwise only their colour codes do.
  if (gap.length > 0) {
    const fit = gap.slice(0, Math.max(0, room()));
    row().cells.push(...fit);
    row().tail += gap.slice(fit.length).map((c) => c.pre).join("");
  }
  row().tail += pending;

  // Render, re-applying the active colour after each break and resetting it before the line end.
  let active: string[] = [];
  const track = (codes: string) => {
    for (const m of codes.match(/\x1b\[[0-9;]*m/g) ?? []) active = isReset(m) ? [] : [...active, m];
  };
  return rows
    .map((r, i) => {
      let out = i === 0 ? "" : " ".repeat(indent) + active.join("");
      for (const c of r.cells) {
        out += c.pre + c.ch;
        track(c.pre);
      }
      out += r.tail;
      track(r.tail);
      if (i < rows.length - 1 && active.length > 0) out += "\x1b[0m";
      return out;
    })
    .join("\n");
}
