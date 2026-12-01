import type { Metadata } from "next";
import { ContactPageClient } from "@/components/ContactPageClient";

export const metadata: Metadata = {
  title: "Contact Equilinks",
  description:
    "Contact Equilinks in Sakumono, Accra: phone, email, opening hours, directions and a private enquiry form.",
  alternates: { canonical: "/contact" }
};

export default async function ContactPage({
  searchParams
}: {
  searchParams: Promise<{ type?: string | string[] }>;
}) {
  const params = await searchParams;
  const corporate = params.type === "corporate";
  return <ContactPageClient initialCorporate={corporate} />;
}
