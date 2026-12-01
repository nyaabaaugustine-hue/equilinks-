import type { Metadata } from "next";
import Image from "next/image";
import { Phone } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ConversationButton } from "@/components/ConversationButton";
import { CrisisNotice } from "@/components/CrisisNotice";
import { NextSteps } from "@/components/NextSteps";
import { bookingServices } from "@/content/services";
import { localeAlternates } from "@/lib/localeMetadata";
import { site, telHref } from "@/content/site";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: "Request an Appointment",
    description:
      "Request a counselling or assessment appointment with Equilinks. Submitting a request does not confirm an appointment; the team will follow up.",
    alternates: localeAlternates("/book", locale)
  };
}

export default async function BookPage({
  searchParams
}: {
  searchParams: Promise<{ service?: string | string[] }>;
}) {
  const params = await searchParams;
  const requested = Array.isArray(params.service) ? params.service[0] : params.service;
  const defaultService =
    requested && (bookingServices as readonly string[]).includes(requested) ? requested : undefined;

  return (
    <>
      <Breadcrumbs items={[{ label: "Appointments" }]} />

      <section className="page-hero page-hero--art page-hero--book">
        <div className="page-hero-art" aria-hidden="true">
          <Image src="/images/book-hero.jpg" alt="" fill sizes="(max-width: 860px) 100vw, (max-width: 1666px) 54vw, 900px" />
        </div>
        <span className="eyebrow">Appointments</span>
        <h1>Take the first step, <em>at your pace.</em></h1>
        <p>Start a conversation and the Equilinks team will follow up to discuss availability. Submission does not mean your appointment is confirmed.</p>
      </section>

      <section className="booking-wrap section-pad">
        <div className="booking-aside">
          <span className="eyebrow">A note before you begin</span>
          <h2>Your privacy <em>matters.</em></h2>
          <p>Please share only the information needed to contact you and arrange an appointment. Do not include diagnoses, trauma histories or other sensitive clinical details when you start the conversation.</p>
          <p className="small-note">Your request remains pending until the practice confirms it with you.</p>
          <NextSteps />
          <CrisisNotice />
        </div>
        <div className="conversation-panel conversation-panel--art">
          <div className="conversation-panel-art" aria-hidden="true" />
          <div className="conversation-panel-body">
            <span className="eyebrow">Ready when you are</span>
            <h2>Start with a short conversation.</h2>
            <p>The appointment form opens in a private pop-up. Tell us how to reach you and the team will follow up to discuss availability.</p>
            <ConversationButton
              service={defaultService}
              ariaLabel="Start a conversation about an appointment"
            />
            <p className="dialog-call">
              Prefer to talk? <a href={telHref(site.phones[0])}><Phone size={14} aria-hidden="true" /> {site.phones[0]}</a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
