import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck, HeartHandshake, Stethoscope } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ConversationButton } from "@/components/ConversationButton";
import { localeAlternates } from "@/lib/localeMetadata";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: "About Equilinks",
    description:
      "Equilinks is a registered counselling and psychological practice in Ghana, supporting individuals, couples, families and organisations since 2011.",
    alternates: localeAlternates("/about", locale)
  };
}

export default function AboutPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "About" }]} />

      <section className="page-hero page-hero--art page-hero--about">
        <div className="page-hero-art" aria-hidden="true">
          <Image src="/images/about-hero.jpg" alt="" fill sizes="(max-width: 860px) 100vw, (max-width: 1666px) 54vw, 900px" />
        </div>
        <span className="eyebrow">About Equilinks</span>
        <h1>A place for understanding, <em>growth and change.</em></h1>
        <p>EQUILINKS Counselling and Psychological Services is duly registered in Ghana and supports emotional wellbeing, mental health and healthy relationships for individuals, couples and organisations.</p>
      </section>

      <section className="about-split section-pad">
        <div className="about-image">
          <Image
            src="/images/practice-building.jpg"
            alt="The Equilinks practice building and its signage in Sakumono, Accra"
            fill
            sizes="(max-width: 1024px) 100vw, 540px"
          />
        </div>
        <div>
          <span className="eyebrow">Our purpose</span>
          <h2>Care that begins with <em>listening.</em></h2>
          <p>We provide accessible, confidential and culturally responsive care in the Ghanaian context.</p>
          <p>We support people through life crises including bereavement, divorce, separation, childhood sexual abuse, relationship issues, anger management, domestic violence and major trauma such as armed robbery or motor accident.</p>
          <Link href="/services" className="text-link">Explore our services <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </section>

      <section className="values-section section-pad">
        <div>
          <span className="eyebrow">Our values</span>
          <h2>Professional in practice. <em>Human at heart.</em></h2>
        </div>
        <div className="values-grid">
          <article>
            <HeartHandshake aria-hidden="true" />
            <h3>Empathy</h3>
            <p>Meeting people with care, dignity and an open mind.</p>
          </article>
          <article>
            <Stethoscope aria-hidden="true" />
            <h3>Professionalism</h3>
            <p>Clear information, responsible practice and respect for boundaries.</p>
          </article>
          <article>
            <ShieldCheck aria-hidden="true" />
            <h3>Confidentiality</h3>
            <p>Taking privacy seriously and explaining how personal information is handled.</p>
          </article>
        </div>
      </section>

      <section className="expert-section section-pad" id="team">
        <div className="expert-backdrop" aria-hidden="true">
          {/* A 22%-opacity wash, so it asks for a small candidate on purpose rather than the full-width box. */}
          <Image
            src="/images/abstract-lights.jpg"
            alt=""
            fill
            sizes="320px"
          />
        </div>
        <div className="expert-portrait">
          <Image
            src="/images/portrait.jpg"
            alt="Dr. May, Founder and CEO of Equilinks"
            fill
            sizes="(max-width: 1024px) 100vw, 440px"
          />
        </div>
        <div className="expert-content">
          <span className="eyebrow">Meet the expert</span>
          <h2>Guidance grounded in <em>care and understanding.</em></h2>
          <p className="expert-intro">Dr. May is a Doctor of Psychology with a PhD in Clinical Psychology and the Founder and CEO of <span className="brand-name">EQUILINKS</span> Counselling and Psychological Services.</p>

          <dl className="credential-list">
            <div><dt>Registration</dt><dd>Member, Ghana Psychological Association (GPA)</dd></div>
            <div><dt>Licence</dt><dd>Licensed to practise by the Ghana Psychology Council (GPC)</dd></div>
            <div><dt>Public service</dt><dd>Board member, Review Tribunal of the Ghana Mental Health Authority (MHA)</dd></div>
            <div><dt>Association role</dt><dd>Greater Accra regional representative, Ghana Psychological Association</dd></div>
            <div><dt>Experience</dt><dd>Private practice for over a decade, with clinical, organisational, teaching and consulting work</dd></div>
          </dl>

          <p className="expert-note">An EAP provider since 2011 across corporate, banking, academic and institutional sectors. <Link href="/corporate-eap">Read about corporate EAP</Link>.</p>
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
