import type { Metadata } from "next";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { Building2, Users, HeartPulse } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ConversationButton } from "@/components/ConversationButton";
import { SectionTitle } from "@/components/SectionTitle";
import { localeAlternates } from "@/lib/localeMetadata";
import { getTranslations } from "next-intl/server";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations("CorporatePage");
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: localeAlternates("/corporate-eap", locale)
  };
}

export default async function CorporatePage() {
  const t = await getTranslations("CorporatePage");
  const navigation = await getTranslations("Navigation");
  return (
    <>
      <Breadcrumbs items={[{ label: navigation("corporate") }]} />

      <section className="page-hero page-hero--emblem">
        <div className="page-hero-emblem" aria-hidden="true">
          <Image src="/images/organisations-art.jpg" alt="" fill sizes="(max-width: 860px) 200px, 460px" />
        </div>
        <span className="eyebrow">{t("eyebrow")}</span>
        <h1>{t.rich("title", { em: (chunks) => <em>{chunks}</em> })}</h1>
        <p>{t("intro")}</p>
        <ConversationButton
          mode="enquiry"
          interest="Corporate EAP"
          organisation
          ariaLabel={t("startEnquiry")}
        />
      </section>

      <section className="corporate-cards section-pad">
        <article>
          <Building2 aria-hidden="true" />
          <h3>{t("employers")}</h3>
          <p>{t("employersText")}</p>
        </article>
        <article>
          <Users aria-hidden="true" />
          <h3>{t("teams")}</h3>
          <p>{t("teamsText")}</p>
        </article>
        <article>
          <HeartPulse aria-hidden="true" />
          <h3>{t("institutions")}</h3>
          <p>{t("institutionsText")}</p>
        </article>
      </section>

      <section className="corporate-model section-pad">
        <SectionTitle
          eyebrow={t("modelEyebrow")}
          title={t.rich("modelTitle", { em: (chunks) => <em>{chunks}</em> })}
          text={t("modelIntro")}
        />

        <ul className="proof-row is-light" aria-label={t("programmeFacts")}>
          <li><strong>2011</strong>{t("eapSince")}</li>
          <li><strong>{t("deliveryModesValue")}</strong>{t("deliveryModes")}</li>
          <li><strong>{t("aggregate")}</strong>{t("aggregateReporting")}</li>
        </ul>

        <div className="approach-points">
          <div>
            <span className="step-number" aria-hidden="true">01</span>
            <h3>{t("scopingTitle")}</h3>
            <p>{t("scopingText")}</p>
          </div>
          <div>
            <span className="step-number" aria-hidden="true">02</span>
            <h3>{t("designTitle")}</h3>
            <p>{t("designText")}</p>
          </div>
          <div>
            <span className="step-number" aria-hidden="true">03</span>
            <h3>{t("deliveryTitle")}</h3>
            <p>{t("deliveryText")}</p>
          </div>
        </div>

        <p className="corporate-model-note">
          {t("privacyNote")}
        </p>

        <div className="summary-request">
          <p>{t("summaryAvailable")}</p>
          <ConversationButton
            className="button button-outline"
            mode="enquiry"
            interest="Corporate EAP"
            organisation
            ariaLabel={t("requestSummary")}
          >
            {t("requestSummary")}
          </ConversationButton>
          <Link href="/services/workplace" className="text-link">{t("workplaceServices")}</Link>
        </div>
      </section>

      <section className="closing-cta">
        <span className="eyebrow">{t("nextStep")}</span>
        <h2>{t("closingTitle")}</h2>
        <p>{t("closingText")}</p>
        <ConversationButton
          mode="enquiry"
          interest="Corporate EAP"
          organisation
          ariaLabel={t("closingAria")}
        />
      </section>
    </>
  );
}
