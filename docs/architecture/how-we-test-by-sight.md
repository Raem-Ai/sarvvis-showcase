# How we test by sight

SARVVIS is built by AI build crews under an AI supervisor, with one person in charge of the business. The rule that
holds it together is simple: **nothing ships until the supervisor has looked at the real thing.**

## The loop

1. **Plan.** The supervisor and the owner agree a design, section by section, and write it down.
2. **Brief.** The supervisor turns the design into small tasks with exact files, real code, and tests written first.
3. **Build.** A fresh crew takes one task, writes the failing test, makes it pass, and reports back.
4. **Judge.** The supervisor opens the work itself: loads the page, runs the program, reads the output. A crew's
   report, a crew's screenshot or a green test run is evidence about the work, not the work.
5. **Pass or redo.** Work that fails goes back with exact instructions: what is wrong, how to fix it, and how it will
   be checked. The loop repeats until every check passes.

## What looking means for a website

- **At real scale.** A page is judged with production-sized content, fifty items and not three, because small test
  data hides layout bugs.
- **At two widths.** A wide desktop window, about 2000 pixels, and a phone, 375 pixels.
- **Against the last good version.** Every check is replayed against the previous build too, so a regression shows up
  as a regression.

## What it meant for this repository

Before this showcase went public, every file in it was read by the supervisor, scanned for anything private by two
scanners, and read again by a reviewer that had never seen the private code.
