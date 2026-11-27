import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { CrisisNotice } from "@/components/CrisisNotice";

export const metadata: Metadata = {
  title: "Questions & Answers",
  description:
    "Answers to common questions about requesting an appointment, confidentiality, first sessions, online sessions and fees at Equilinks.",
  alternates: { canonical: "/faq" }
};

const faqs = [
  {
    q: "How do I request an appointment?",
    a: "Use the appointment request form or call the practice during opening hours. The team will contact you to discuss availability and answer your questions. Submitting a request does not confirm an appointment."
  },
  {
    q: "Do I need a referral?",
    a: "No referral is needed to make an enquiry. Some assessments and organisational services involve additional information, which the team will explain before anything is arranged."
  },
  {
    q: "Is what I share confidential?",
    a: "Conversations with a practitioner are confidential, within the professional limits that apply to counselling and psychology. The practice will explain those limits clearly before your first appointment."
  },
  {
    q: "What happens in a first session?",
    a: "A first session is usually a conversation about what brings you in, what you would like to be different, and how the practitioner can help. It is also a chance to ask questions and decide whether the fit feels right."
  },
  {
    q: "Do you offer online sessions?",
    a: "Online sessions can be discussed when you make your request. Tell the team your preference and they will explain what is currently available."
  },
  {
    q: "What does a session cost?",
    a: "Fees are confirmed by the practice before an appointment is booked. Contact the team for current fees and payment options."
  },
  {
    q: "How long will I wait to hear back?",
    a: "The team responds during opening hours. If you need help urgently, please use the emergency information on this page rather than waiting for a reply."
  },
  {
    q: "Can I ask about support for someone else?",
    a: "You can contact the practice to ask about options. The team will explain what is possible and what consent is needed, particularly for children and young people."
  }
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a }
  }))
};

export default function FaqPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "FAQ" }]} />
      <section className="page-hero">
        <span className="eyebrow">Questions &amp; answers</span>
        <h1>Clear answers, <em>before you begin.</em></h1>
        <p>Common questions about appointments, confidentiality, first sessions and fees. If yours is not here, the team is glad to help.</p>
      </section>

      <section className="section-pad">
        <div className="faq-list">
          {faqs.map((item) => (
            <details className="faq-item" key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>

        <CrisisNotice />

        <div className="center-action">
          <Link href="/contact" className="button button-primary">
            Ask the team <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <JsonLd data={faqJsonLd} />
    </>
  );
}
