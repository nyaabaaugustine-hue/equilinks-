import { routing } from "@/i18n/routing";

export function localeAlternates(path: string, locale: string) {
  const normalized = path === "/" ? "" : path;
  const languages = Object.fromEntries(
    routing.locales.map((item) => [item, `/${item}${normalized}`])
  );

  return {
    canonical: `/${locale}${normalized}`,
    languages
  };
}