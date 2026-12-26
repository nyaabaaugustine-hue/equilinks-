import type { Metadata } from "next";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { CrisisNotice } from "@/components/CrisisNotice";
import { localeAlternates } from "@/lib/localeMetadata";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: "Questions & Answers",
    description:
      "Answers to common questions about requesting an appointment, confidentiality, first sessions, online sessions and fees at Equilinks.",
    alternates: localeAlternates("/faq", locale)
  };
}

const faqGroups = [
  {
    label: "Appointments",
    items: [
      {
        q: "How do I request an appointment?",
        a: "Use the appointment request form or call the practice during opening hours. The team will contact you to discuss availability and answer your questions. Submitting a request does not confirm an appointment."
      },
      {
        q: "Do I need a referral?",
        a: "No referral is needed to make an enquiry. Some assessments and organisational services involve additional information, which the team will explain before anything is arranged."
      },
      {
        q: "How long will I wait to hear back?",
        a: "The team responds during opening hours. If you need help urgently, please use the emergency information on this page rather than waiting for a reply."
      }
    ]
  },
  {
    label: "Sessions and confidentiality",
    items: [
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
      }
    ]
  },
  {
    label: "Fees and practicalities",
    items: [
      {
        q: "What does a session cost?",
        a: "Fees are confirmed by the practice before an appointment is booked. Contact the team for current fees and payment options."
      }
    ]
  },
  {
    label: "Asking for someone else",
    items: [
      {
        q: "Can I ask about support for someone else?",
        a: "You can contact the practice to ask about options. The team will explain what is possible and what consent is needed, particularly for children and young people."
      }
    ]
  }
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqGroups.flatMap((group) =>
    group.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a }
    }))
  )
};

export default function FaqPage() {
  return (
    <div className="faq-page">
      <Breadcrumbs items={[{ label: "FAQ" }]} />
      <section className="page-hero page-hero--art page-hero--faq">
        <div className="page-hero-art" aria-hidden="true">
          <Image src="/images/faq-hero.jpg" alt="" fill sizes="(max-width: 860px) 100vw, (max-width: 1666px) 54vw, 900px" />
        </div>
        <span className="eyebrow">Questions &amp; answers</span>
        <h1>Clear answers, <em>before you begin.</em></h1>
        <p>Common questions about appointments, confidentiality, sessions and fees. If yours is not here, the team is glad to help.</p>
      </section>

      <section className="section-pad">
        <div className="faq-list">
          {faqGroups.map((group) => (
            <div className="faq-group" key={group.label}>
              <h2>{group.label}</h2>
              {group.items.map((item) => (
                <details className="faq-item" key={item.q}>
                  <summary>
                    {item.q}
                    <ChevronDown size={18} aria-hidden="true" />
                  </summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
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
    </div>
  );
}
