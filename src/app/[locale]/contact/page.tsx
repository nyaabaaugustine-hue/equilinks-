import type { Metadata } from "next";
import { ContactPageClient } from "@/components/ContactPageClient";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { localeAlternates } from "@/lib/localeMetadata";
import { getTranslations } from "next-intl/server";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations("ContactPage");
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: localeAlternates("/contact", locale)
  };
}

export default async function ContactPage({
  searchParams
}: {
  searchParams: Promise<{ type?: string | string[] }>;
}) {
  const params = await searchParams;
  const corporate = params.type === "corporate";
  const t = await getTranslations("Navigation");
  return (
    <>
      <Breadcrumbs items={[{ label: t("contact") }]} />
      <ContactPageClient initialCorporate={corporate} />
    </>
  );
}
