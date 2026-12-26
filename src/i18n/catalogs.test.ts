import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { routing } from "@/i18n/routing";

function readCatalog(locale: string): Record<string, unknown> {
  return JSON.parse(
    readFileSync(new URL(`../../messages/${locale}.json`, import.meta.url), "utf8")
  ) as Record<string, unknown>;
}

function catalogKeys(value: Record<string, unknown>, prefix = ""): string[] {
  return Object.entries(value).flatMap(([key, entry]) => {
    const fullKey = prefix ? `${prefix}.${key}` : key;
    if (entry && typeof entry === "object" && !Array.isArray(entry)) {
      return catalogKeys(entry as Record<string, unknown>, fullKey);
    }
    return [fullKey];
  });
}

describe("translation catalogs", () => {
  it("supports exactly the five configured locales", () => {
    expect(routing.locales).toEqual(["en", "fr", "es", "de", "ar"]);
  });

  it("has matching message keys in every locale", () => {
    const expected = catalogKeys(readCatalog("en")).sort();

    for (const locale of routing.locales.slice(1)) {
      expect(catalogKeys(readCatalog(locale)).sort(), `Catalog key mismatch for ${locale}`)
        .toEqual(expected);
    }
  });
});
