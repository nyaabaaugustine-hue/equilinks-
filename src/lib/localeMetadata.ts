import { routing } from "@/i18n/routing";

export function localeAlternates(path: string, locale: string) {
  const normalized = path === "/" ? "" : path;
  const languages: Record<string, string> = {};

  for (const item of routing.locales) {
    const prefix = item === routing.defaultLocale ? "" : `/${item}`;
    languages[item] = `${prefix}${normalized || "/"}`;
  }

  const canonical =
    locale === routing.defaultLocale ? normalized || "/" : `/${locale}${normalized || ""}` || "/";

  return {
    canonical,
    languages
  };
}