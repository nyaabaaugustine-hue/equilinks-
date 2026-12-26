import type { Metadata } from "next";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { ArrowRight, ShieldCheck, HeartHandshake, Stethoscope } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ConversationButton } from "@/components/ConversationButton";
import { localeAlternates } from "@/lib/localeMetadata";
import { getTranslations } from "next-intl/server";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations("AboutPage");
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: localeAlternates("/about", locale)
  };
}

export default async function AboutPage() {
  const t = await getTranslations("AboutPage");
  const navigation = await getTranslations("Navigation");
  return (
    <>
      <Breadcrumbs items={[{ label: navigation("about") }]} />

      <section className="page-hero page-hero--art page-hero--about">
        <div className="page-hero-art" aria-hidden="true">
          <Image src="/images/about-hero.jpg?v=20261226" alt="" fill sizes="(max-width: 860px) 100vw, (max-width: 1666px) 54vw, 900px" />
        </div>
        <span className="eyebrow">{t("heroEyebrow")}</span>
        <h1>{t.rich("heroTitle", { em: (chunks) => <em>{chunks}</em> })}</h1>
        <p>{t("heroText")}</p>
      </section>

      <section className="about-split section-pad">
        <div className="about-image">
          <Image
            src="/images/practice-building.jpg?v=20261226"
            alt="The Equilinks practice building and its signage in Sakumono, Accra"
            fill
            sizes="(max-width: 1024px) 100vw, 540px"
          />
        </div>
        <div>
          <span className="eyebrow">{t("purposeEyebrow")}</span>
          <h2>{t.rich("purposeTitle", { em: (chunks) => <em>{chunks}</em> })}</h2>
          <p>{t("purposeText1")}</p>
          <p>{t("purposeText2")}</p>
          <Link href="/services" className="text-link">{t("exploreServices")} <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </section>

      <section className="values-section section-pad">
        <div>
          <span className="eyebrow">{t("valuesEyebrow")}</span>
          <h2>{t.rich("valuesTitle", { em: (chunks) => <em>{chunks}</em> })}</h2>
        </div>
        <div className="values-grid">
          <article>
            <HeartHandshake aria-hidden="true" />
            <h3>{t("empathy")}</h3>
            <p>{t("empathyText")}</p>
          </article>
          <article>
            <Stethoscope aria-hidden="true" />
            <h3>{t("professionalism")}</h3>
            <p>{t("professionalismText")}</p>
          </article>
          <article>
            <ShieldCheck aria-hidden="true" />
            <h3>{t("confidentiality")}</h3>
            <p>{t("confidentialityText")}</p>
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
            src="/images/portrait.jpg?v=20261226"
            alt="Dr. May, Founder and CEO of Equilinks"
            fill
            sizes="(max-width: 1024px) 100vw, 440px"
          />
        </div>
        <div className="expert-content">
          <span className="eyebrow">{t("meetExpert")}</span>
          <h2>{t.rich("expertTitle", { em: (chunks) => <em>{chunks}</em> })}</h2>
          <p className="expert-intro">{t("degree")}</p>

          <dl className="credential-list">
            <div><dt>{t("registration")}</dt><dd>{t("registrationText")}</dd></div>
            <div><dt>{t("licence")}</dt><dd>{t("licenceText")}</dd></div>
            <div><dt>{t("publicService")}</dt><dd>{t("publicServiceText")}</dd></div>
            <div><dt>{t("associationRole")}</dt><dd>{t("associationRoleText")}</dd></div>
            <div><dt>{t("experience")}</dt><dd>{t("experienceText")}</dd></div>
          </dl>

          <p className="expert-note">{t("expertNote")} <Link href="/corporate-eap">{t("readCorporate")}</Link>.</p>
          <ConversationButton ariaLabel={t("startConversationAria")} />
        </div>
      </section>

      <section className="closing-cta">
        <span className="eyebrow">{t("startEnquiry")}</span>
        <h2>{t.rich("closingTitle", { em: (chunks) => <em>{chunks}</em> })}</h2>
        <p>{t("closingText")}</p>
        <ConversationButton mode="enquiry" ariaLabel={t("startConversationAria")} />
      </section>
    </>
  );
}
