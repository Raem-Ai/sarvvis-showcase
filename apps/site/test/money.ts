/**
 * The money guard's one pattern, for the hero card test
 * (test/heroes.test.ts). Every figure is read whole, never as a piece of a longer one, so a longer figure can never pass
 * as an allowed price: "$1999" is never "$199", "$99,9999" never "$99,999" or "$99", "1,49.5¢" and "1.49.5¢" never "49.5¢".
 * - Each digit run is greedy and a comma group takes its whole run, so a read can only stop where the digits stop;
 *   (?!\d) makes sure it never backs off to a shorter, allowed figure.
 * - A comma joins a group only when a digit follows it at once, so a sentence comma ("$990, two months free") is not
 *   swallowed.
 * - The cent branch never starts right after a digit (or a digit and one dot or comma), so it cannot pick the tail off a
 *   longer figure; it may itself start with one dot or comma, so ".50¢" or ",50¢" is still read as a figure, never
 *   skipped; and it takes every dot or comma group up to the ¢, so a malformed figure like "1.49.5¢" is read whole (and
 *   fails) rather than matching nothing.
 * - \s* catches split markup like <span>$</span>99, which the tag strip turns into "$ 99"; strip whitespace from each
 *   match to join it back to "$99".
 * Global: use it with String.prototype.match, never .test (a global pattern's .test carries lastIndex between calls).
 */
export const MONEY = /\$\s*\d+(?:,\d+)*(?:\.\d+)?(?!\d)|(?<!\d[.,]?)[.,]?\d+(?:[.,]\d+)*\s*¢/g;
