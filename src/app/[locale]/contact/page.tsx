import type { Metadata } from "next";
import { ContactPageClient } from "@/components/ContactPageClient";
import { localeAlternates } from "@/lib/localeMetadata";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: "Contact Equilinks",
    description:
      "Contact Equilinks in Sakumono, Accra: phone, email, opening hours, directions and a private enquiry form.",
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
  return <ContactPageClient initialCorporate={corporate} />;
}
