import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "fr", "es", "de", "ar"],
  defaultLocale: "en",
  localePrefix: "always",
  localeDetection: false,
  localeCookie: { maxAge: 60 * 60 * 24 * 365 }
});
