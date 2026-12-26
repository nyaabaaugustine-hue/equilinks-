import type { Metadata } from "next";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ConversationButton } from "@/components/ConversationButton";
import { CtaBand } from "@/components/CtaBand";
import { services, concerns } from "@/content/services";
import { localeAlternates } from "@/lib/localeMetadata";
import { getLocale, getTranslations } from "next-intl/server";
import { localizeConcerns, localizeServices } from "@/content/serviceTranslations";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations("ServicesPage");
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: localeAlternates("/services", locale)
  };
}

export default async function ServicesPage() {
  const locale = await getLocale();
  const navigation = await getTranslations("Navigation");
  const t = await getTranslations("ServicesPage");
  const localizedServices = localizeServices(services, locale);
  const localizedConcerns = localizeConcerns(concerns, locale);
  return (
    <>
      <Breadcrumbs items={[{ label: navigation("services") }]} />

      <section className="page-hero page-hero--mark">
        <div className="page-hero-mark" aria-hidden="true">
          <Image src="/images/services-art.jpg" alt="" fill sizes="(max-width: 860px) 170px, 320px" />
        </div>
        <span className="eyebrow">{t("eyebrow")}</span>
        <h1>{t.rich("title", { em: (chunks) => <em>{chunks}</em> })}</h1>
        <p>{t("intro")}</p>
        <ul className="jump-list" aria-label={t("jumpLabel")}>
          {localizedServices.map((service) => (
            <li key={service.id}>
              <a href={`#${service.id}`}>{service.cardTitle}</a>
            </li>
          ))}
        </ul>
      </section>

      <section className="service-stories section-pad">
        <div className="stories-list">
          {localizedServices.map((service) => (
            <article className="service-story" id={service.id} key={service.id}>
              <div className="story-body">
                <span className="eyebrow">{t("pathway", { number: service.n })}</span>
                <h2>
                  <Link href={`/services/${service.id}`}>{service.title}</Link>
                </h2>
                <p>{service.desc}</p>
                <p className="story-who"><strong>{t("whoMaySupport")}</strong> {service.who}</p>
                <Link href={`/services/${service.id}`} className="text-link">{t("exploreService")} <ArrowRight size={15} aria-hidden="true"/></Link>
              </div>
              <div className="story-media">
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  sizes="(max-width: 860px) 100vw, 555px"
                />
                <span className="story-number" aria-hidden="true">{service.n}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="help-section section-pad" id="concerns">
        <div className="help-intro">
          <span className="eyebrow">{t("concernsEyebrow")}</span>
          <h2>{t("concernsTitle")}</h2>
          <p>{t("concernsText")}</p>
          <ConversationButton className="text-link" mode="enquiry" ariaLabel={t("startConversationAria")} />
        </div>
        <ul className="topic-list">
          {localizedConcerns.map((concern) => (
            <li className="topic-item" key={concern}>{concern}</li>
          ))}
        </ul>
      </section>

      <CtaBand
        eyebrow={t("ctaEyebrow")}
        title={t.rich("ctaTitle", { em: (chunks) => <em>{chunks}</em> })}
        text={t("ctaText")}
        photo="/images/practice-building.jpg?v=20261226"
      >
        <ConversationButton mode="enquiry" ariaLabel={t("startConversationAria")} />
        <Link href="/book" className="button button-ghost">
          {t("howRequests")} <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </CtaBand>
    </>
  );
}
