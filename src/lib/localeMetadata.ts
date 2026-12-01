import { routing } from "@/i18n/routing";

export function localeAlternates(path: string, locale: string) {
  const normalized = path === "/" ? "" : path;
  const languages: Record<string, string> = {};

  for (const item of routing.locales) {
    const prefix = `/${item}`;
    languages[item] = `${prefix}${normalized || ""}` || `/${item}`;
  }

  const canonical = `/${locale}${normalized || ""}` || `/${locale}`;

  return {
    canonical,
    languages
  };
}