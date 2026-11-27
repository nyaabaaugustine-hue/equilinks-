import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck, HeartHandshake, Stethoscope } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ConversationButton } from "@/components/ConversationButton";

export const metadata: Metadata = {
  title: "About Equilinks",
  description:
    "Equilinks is a registered counselling and psychological practice in Ghana, supporting individuals, couples, families and organisations since 2011.",
  alternates: { canonical: "/about" }
};

export default function AboutPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "About" }]} />

      <section className="page-hero">
        <span className="eyebrow">About Equilinks</span>
        <h1>A place for understanding, <em>growth and change.</em></h1>
        <p>EQUILINKS Counselling and Psychological Services is duly registered in Ghana and supports emotional wellbeing, mental health and healthy relationships for individuals, couples and organisations.</p>
      </section>

      <section className="about-split section-pad">
        <div className="about-image" role="img" aria-label="Welcoming counselling practice interior" />
        <div>
          <span className="eyebrow">Our purpose</span>
          <h2>Care that begins with <em>listening.</em></h2>
          <p>We provide accessible, confidential and culturally responsive care in the Ghanaian context.</p>
          <p>We support people through life crises including bereavement, divorce, separation, childhood sexual abuse, relationship issues, anger management, domestic violence and major trauma such as armed robbery or motor accident.</p>
          <Link href="/services" className="text-link">Explore our services <ArrowRight size={16} /></Link>
        </div>
      </section>

      <section className="values-section section-pad">
        <div>
          <span className="eyebrow">Our values</span>
          <h2>Professional in practice. <em>Human at heart.</em></h2>
        </div>
        <div className="values-grid">
          <article><HeartHandshake /><h3>Empathy</h3><p>Meeting people with care, dignity and an open mind.</p></article>
          <article><Stethoscope /><h3>Professionalism</h3><p>Clear information, responsible practice and respect for boundaries.</p></article>
          <article><ShieldCheck /><h3>Confidentiality</h3><p>Taking privacy seriously and explaining how personal information is handled.</p></article>
        </div>
      </section>

      <section className="expert-section section-pad" id="team">
        <div className="expert-portrait" role="img" aria-label="Portrait placeholder for Equilinks lead expert" />
        <div className="expert-content">
          <span className="eyebrow">Meet the expert</span>
          <h2>Guidance grounded in <em>care and understanding.</em></h2>
          <p className="expert-intro">Dr. May is a Doctor of Psychology with a PhD in Clinical Psychology and the Founder and CEO of EQUILINKS Counselling and Psychological Services.</p>
          <div className="expert-detail">
            <strong>Dr. May</strong>
            <p>A registered member of the Ghana Psychological Association (GPA) and licensed to practise by the Ghana Psychology Council (GPC), Dr. May has worked in private practice for over a decade with clinical, organisational, teaching and consulting experience. Dr. May is a board member of the Review Tribunal of the Ghana Mental Health Authority (MHA), the Greater Accra regional representative of the GPA, and an EAP provider since 2011 across corporate, banking, academic and institutional sectors.</p>
          </div>
          <p className="expert-note">Dr. May’s EAP work includes employee wellbeing, organisational effectiveness, counselling, psychometric assessment and workplace interventions, delivered on-site and at the clinic.</p>
          <ConversationButton ariaLabel="Start a conversation about a consultation" />
        </div>
      </section>

      <section className="closing-cta">
        <span className="eyebrow">A welcoming first step</span>
        <h2>Let’s begin with a <em>conversation.</em></h2>
        <p>Contact Equilinks to ask about services or discuss the next step.</p>
        <ConversationButton mode="enquiry" ariaLabel="Start a conversation with Equilinks" />
      </section>
    </>
  );
}
