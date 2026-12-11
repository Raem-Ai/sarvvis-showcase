type Nav = { userAgentData?: unknown } | undefined;

/** The bending filter (backdrop-filter: url(#...)) renders only in Chromium. Chromium alone exposes navigator.userAgentData. */
export function liquidSupported(nav: Nav): boolean {
  return !!nav && "userAgentData" in nav && nav.userAgentData != null;
}
/** Adds or removes class `lq` on the root. `?liquid=off` forces the frosted fallback (for judging the Safari look in Chrome). */
export function applyLiquid(root: { classList: { toggle(c: string, on: boolean): unknown } }, nav: Nav, search: string): boolean {
  const on = new URLSearchParams(search).get("liquid") !== "off" && liquidSupported(nav);
  root.classList.toggle("lq", on);
  return on;
}
