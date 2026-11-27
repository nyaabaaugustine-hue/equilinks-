import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ConversationButton } from "@/components/ConversationButton";
import { CrisisNotice } from "@/components/CrisisNotice";
import { fullAddress, site, telHref } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact Equilinks",
  description:
    "Contact Equilinks in Sakumono, Accra: phone, email, opening hours, directions and a private enquiry pop-up.",
  alternates: { canonical: "/contact" }
};

export default async function ContactPage({
  searchParams
}: {
  searchParams: Promise<{ type?: string | string[] }>;
}) {
  const params = await searchParams;
  const corporate = params.type === "corporate";

  return (
    <>
      <Breadcrumbs items={[{ label: "Contact" }]} />

      <section className="page-hero">
        <span className="eyebrow">Get in touch</span>
        <h1>Start with a <em>conversation.</em></h1>
        <p>Contact Equilinks to ask about services, appointments or workplace wellbeing enquiries.</p>
      </section>

      <section className="contact-layout section-pad">
        <div className="contact-details">
          <h2>We would be glad to hear from you.</h2>
          <p>
            Choose the contact method that feels most comfortable. Please avoid sending private clinical details
            through ordinary email or messaging.
          </p>

          <div>
            <MapPin aria-hidden="true" />
            <span>
              <strong>Visit</strong>
              <small>{fullAddress}</small>
            </span>
          </div>

          <div>
            <Phone aria-hidden="true" />
            <span>
              <strong>Call</strong>
              <small>
                {site.phones.map((phone, index) => (
                  <span key={phone}>
                    <a href={telHref(phone)}>{phone}</a>
                    {index < site.phones.length - 1 ? <br /> : null}
                  </span>
                ))}
              </small>
            </span>
          </div>

          <div>
            <Mail aria-hidden="true" />
            <span>
              <strong>Email</strong>
              <small><a href={`mailto:${site.email}`}>{site.email}</a></small>
            </span>
          </div>

          <div>
            <Clock aria-hidden="true" />
            <span>
              <strong>Hours</strong>
              <small>{site.hoursSummary}</small>
            </span>
          </div>

          <CrisisNotice />
        </div>

        <div className="conversation-panel">
          <span className="eyebrow">Send a message</span>
          <h2>How can we help?</h2>
          <p>
            {corporate
              ? "Open a private enquiry form with corporate details ready for you. Share aggregate information only — please do not include individual employee details."
              : "Open a private enquiry form and tell us, in general terms, what you would like to ask. Please avoid sending clinical details through ordinary messages."}
          </p>
          <ConversationButton
            mode="enquiry"
            interest={corporate ? "Corporate EAP" : undefined}
            organisation={corporate}
            ariaLabel="Start a general enquiry conversation"
          />
          <p className="small-note">The team will reply during opening hours. For appointments, the form can switch to an appointment request.</p>
        </div>
      </section>

      <section className="closing-cta">
        <h2>Ready to request an appointment?</h2>
        <p>Start a conversation and the team will follow up to discuss availability.</p>
        <ConversationButton ariaLabel="Start a conversation about an appointment" />
      </section>
    </>
  );
}
