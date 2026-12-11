/** One photo per visit, never the same as last visit's. */
export function pickHero(pool: readonly number[], last: number | null, rand: () => number): number {
  const choices = pool.length > 1 ? pool.filter((n) => n !== last) : pool;
  return choices[Math.min(choices.length - 1, Math.floor(rand() * choices.length))];
}
