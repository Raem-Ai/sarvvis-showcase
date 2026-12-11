import { SUPPORT_EMAIL } from "@raem/shared";
import { t, type Lang } from "./i18n/index.js";

export const DEMO_NUMBER = { display: "(555) 010-0000", tel: "+15550100000" } as const;
/** The site goes live WITHOUT the number; it appears only after the demo line passes its test calls. */
export function showDemoNumber(env: Record<string, string | undefined> = import.meta.env as Record<string, string | undefined>): boolean {
  return env.PUBLIC_SHOW_DEMO_NUMBER === "1";
}
/** The company behind SARVVIS, as the Organization block in every page's head names it. Tests read it from here. */
export const COMPANY_LEGAL_NAME = "RAEM AI, Inc.";
export const CONSOLE_ORIGIN = "https://console.sarvvis.ai";
export const signupUrl = (lang: Lang): string => `${CONSOLE_ORIGIN}/signup${lang === "es" ? "?lang=es" : ""}`;
export const signinUrl = (): string => `${CONSOLE_ORIGIN}/`;
/** The pricing page's "Talk to a Specialist" email, its subject in the page's own language. */
export const specialistMailto = (lang: Lang): string => `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(t(lang, "pricing.specialist.title"))}`;

export type PageKey = "home" | "pricing" | "homeServices" | "howItWorks" | "about" | "faq" | "privacy" | "terms" | "texting";
export const PAGE_PATHS: Record<PageKey, string> = {
  home: "/", pricing: "/pricing", homeServices: "/home-services", howItWorks: "/how-it-works",
  about: "/about", faq: "/faq", privacy: "/privacy", terms: "/terms", texting: "/texting-consent",
};
