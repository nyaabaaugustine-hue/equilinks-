import type { Metadata } from "next";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { Building2, Users, HeartPulse } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ConversationButton } from "@/components/ConversationButton";
import { SectionTitle } from "@/components/SectionTitle";
import { localeAlternates } from "@/lib/localeMetadata";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: "Corporate EAP & Workplace Wellbeing",
    description:
      "Employee assistance programmes, counselling and workplace psychological services for organisations in Ghana, delivered on-site and clinic-based since 2011.",
    alternates: localeAlternates("/corporate-eap", locale)
  };
}

export default function CorporatePage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Corporate EAP" }]} />

      <section className="page-hero page-hero--emblem">
        <div className="page-hero-emblem" aria-hidden="true">
          <Image src="/images/organisations-art.jpg" alt="" fill sizes="(max-width: 860px) 200px, 460px" />
        </div>
        <span className="eyebrow">For organisations</span>
        <h1>Support people. Strengthen <em>workplaces.</em></h1>
        <p>An EAP provider since 2011, delivering on-site and clinic-based services across corporate, banking, academic and institutional sectors.</p>
        <ConversationButton
          mode="enquiry"
          interest="Corporate EAP"
          organisation
          ariaLabel="Start a conversation about an EAP programme"
        />
      </section>

      <section className="corporate-cards section-pad">
        <article>
          <Building2 aria-hidden="true" />
          <h3>For employers</h3>
          <p>Since 2011, we have supported employees across diverse industries and delivered on-site psychological services.</p>
        </article>
        <article>
          <Users aria-hidden="true" />
          <h3>For teams</h3>
          <p>Ongoing counselling for staff and leadership and workplace mental-health trainings, focused on employee wellbeing and organisational effectiveness.</p>
        </article>
        <article>
          <HeartPulse aria-hidden="true" />
          <h3>For institutions</h3>
          <p>We have partnered with institutions to strengthen wellbeing systems, with counselling, psychometric assessment and workplace interventions available on-site and at the clinic.</p>
        </article>
      </section>

      <section className="corporate-model section-pad">
        <SectionTitle
          eyebrow="How an engagement works"
          title={<>A programme shaped around <em>your organisation.</em></>}
          text="Every engagement begins with a conversation about the support you are exploring, then a design that fits your people, sites and schedule."
        />

        <ul className="proof-row is-light" aria-label="Programme facts">
          <li><strong>2011</strong>EAP provider since</li>
          <li><strong>On-site &amp; clinic</strong>Delivery modes</li>
          <li><strong>Aggregate</strong>Reporting only</li>
        </ul>

        <div className="approach-points">
          <div>
            <span className="step-number" aria-hidden="true">01</span>
            <h3>Scoping conversation</h3>
            <p>We start with what you are seeing, what you have already tried and what support you are exploring. No individual employee information is involved.</p>
          </div>
          <div>
            <span className="step-number" aria-hidden="true">02</span>
            <h3>Programme design</h3>
            <p>We agree the services, whether delivery is on-site, clinic-based or a mix, and how the programme is communicated to staff.</p>
          </div>
          <div>
            <span className="step-number" aria-hidden="true">03</span>
            <h3>Delivery and review</h3>
            <p>We deliver the agreed services and review with the organisation, using aggregate reporting only.</p>
          </div>
        </div>

        <p className="corporate-model-note">
          Programmes are scoped per organisation. Per-employee pricing is not published, and individual employee
          information is never shared with employers.
        </p>

        <div className="summary-request">
          <p>A short EAP summary for your leadership team is available on request.</p>
          <ConversationButton
            className="button button-outline"
            mode="enquiry"
            interest="Corporate EAP"
            organisation
            ariaLabel="Request the EAP summary"
          >
            Request the summary
          </ConversationButton>
          <Link href="/services/workplace" className="text-link">Workplace wellbeing services</Link>
        </div>
      </section>

      <section className="closing-cta">
        <span className="eyebrow">Next step</span>
        <h2>Let&apos;s talk about your people.</h2>
        <p>Share a few details about your organisation and the kind of support you are exploring. Aggregate reporting only — individual employee information is never shared with employers.</p>
        <ConversationButton
          mode="enquiry"
          interest="Corporate EAP"
          organisation
          ariaLabel="Start a corporate EAP conversation"
        />
      </section>
    </>
  );
}
