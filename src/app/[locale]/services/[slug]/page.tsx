import type { Metadata } from "next";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { notFound } from "next/navigation";
import { ArrowRight, Phone } from "lucide-react";
import { AssessmentTimeline } from "@/components/AssessmentTimeline";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ConcernLinks } from "@/components/ConcernLinks";
import { ConversationButton } from "@/components/ConversationButton";
import { CrisisNotice } from "@/components/CrisisNotice";
import { CtaBand } from "@/components/CtaBand";
import { FirstSession } from "@/components/FirstSession";
import { FormatCompare } from "@/components/FormatCompare";
import { JsonLd } from "@/components/JsonLd";
import { ReferralBlock } from "@/components/ReferralBlock";
import { ServiceFaq, serviceFaqEntries, type ServiceFaqCopy } from "@/components/ServiceFaq";
import { ServiceRouter } from "@/components/ServiceRouter";
import { getService, services } from "@/content/services";
import { site, socialImage, telHref } from "@/content/site";
import { localeAlternates } from "@/lib/localeMetadata";
import { localizeService } from "@/content/serviceTranslations";
import { getTranslations } from "next-intl/server";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return services.map((service) => ({ slug: service.id }));
}

function accentTitle(title: string) {
  const split = title.lastIndexOf(" ");
  if (split < 0) return title;
  return (
    <>
      {title.slice(0, split)} <em>{title.slice(split + 1)}</em>
    </>
  );
}

export async function generateMetadata({ params }: { params: Promise<Params & { locale: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const source = getService(slug);
  const service = source ? localizeService(source, locale) : undefined;
  if (!service) return {};

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: localeAlternates(`/services/${service.id}`, locale),
    openGraph: {
      title: `${service.metaTitle} | ${site.name}`,
      description: service.metaDescription,
      url: `/services/${service.id}`,
      images: [socialImage]
    }
  };
}

export default async function ServiceDetailPage({ params }: { params: Promise<Params & { locale: string }> }) {
  const { locale, slug } = await params;
  const source = getService(slug);
  if (!source) notFound();
  const service = localizeService(source, locale);
  const navigation = await getTranslations("Navigation");
  const details = await getTranslations("ServiceDetails");
  const servicesCopy = await getTranslations("ServicesPage");
  const common = await getTranslations("Common");
  const localizedServices = services.map((item) => localizeService(item, locale));
  const localizedFormats = service.formats.map((format) => {
    switch (format) {
      case "In-person at Sakumono":
        return details("inPerson");
      case "Online, discussed at enquiry":
        return details("onlineAtEnquiry");
      case "On-site at your organisation":
        return details("onSite");
      case "Clinic-based at Sakumono":
        return details("clinic");
      default:
        return format;
    }
  });
  const serviceFaqCopy: ServiceFaqCopy = {
    formatQuestion: details("faqFormatQ"),
    formatSingle: details("faqFormatSingle"),
    formatMultiple: details("faqFormatMultiple"),
    shared: [
      { q: details("faqStartQ"), a: details("faqStartA") },
      { q: details("faqFeesQ"), a: details("faqFeesA") },
      { q: details("faqOtherQ"), a: details("faqOtherA") }
    ],
    faqTitle: details("faqTitle"),
    heading: details.rich("faqHeading", { em: (chunks) => <em>{chunks}</em> })
  };

  const related = service.related
    .map((id) => localizedServices.find((item) => item.id === id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${site.url}/services/${service.id}#service`,
    name: service.title,
    serviceType: service.title,
    description: service.metaDescription,
    url: `${site.url}/services/${service.id}`,
    provider: { "@id": `${site.url}#practice` },
    areaServed: { "@type": "AdministrativeArea", name: "Greater Accra, Ghana" },
    audience: { "@type": "Audience", audienceType: service.who },
    availableChannel: service.formats.map((format) => ({
      "@type": "ServiceChannel",
      name: format
    }))
  };

  // Built from the same list the section renders, so the markup never claims an
  // answer the page does not show.
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${site.url}/services/${service.id}#faq`,
    mainEntity: serviceFaqEntries(service.faq, localizedFormats, serviceFaqCopy).map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a }
    }))
  };

  return (
    <>
      <Breadcrumbs items={[{ label: navigation("services"), href: "/services" }, { label: service.title }]} />

      <ServiceRouter />

      <nav className="sibling-switcher" aria-label={details("allServices")}>
        <span className="eyebrow">{details("allPathways")}</span>
        <ul>
          {localizedServices.map((item) => (
            <li key={item.id}>
              <Link href={`/services/${item.id}`} aria-current={item.id === service.id ? "page" : undefined}>
                {item.cardTitle}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <section className="service-detail-hero">
        <div className="service-detail-copy">
          <span className="eyebrow">{servicesCopy("pathway", { number: service.n })}</span>
          <h1>{accentTitle(service.title)}</h1>
          <p className="service-detail-lede">{service.intro}</p>
          <div className="hero-actions">
            <ConversationButton
              service={source.bookingOption}
              ariaLabel={details("startConversationAbout", { service: service.title })}
            />
            <a href={telHref(site.phones[0])} className="button button-outline">
              <Phone size={15} aria-hidden="true" /> {details("call")} {site.phones[0]}
            </a>
          </div>
          <p className="service-detail-note">
            {details("requestNote")}
          </p>
        </div>
        <div className="service-detail-media">
          <Image
            src={service.image}
            alt={service.alt}
            fill
            priority
            sizes="(max-width: 860px) 100vw, 520px"
          />
        </div>
      </section>

      <section className="service-detail-body section-pad">
        <div>
          <span className="eyebrow">{details("whatIncludes")}</span>
          <h2>{details.rich("supportTitle", { em: (chunks) => <em>{chunks}</em> })}</h2>
          <ul className="detail-list">
            {service.includes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <aside className="detail-facts" aria-label={details("atGlance")}>
          <span className="eyebrow">{details("atGlance")}</span>
          <dl>
            <div className="fact-row">
              <dt>{details("format")}</dt>
              <dd>{localizedFormats.join(" · ")}</dd>
            </div>
            <div className="fact-row">
              <dt>{details("whoMaySupport")}</dt>
              <dd>{service.who}</dd>
            </div>
            <div className="fact-row">
              <dt>{details("sessionLength")}</dt>
              <dd>{details("confirmedBeforeBooking")}</dd>
            </div>
            <div className="fact-row">
              <dt>{details("fees")}</dt>
              <dd>
                {details("feesText")}{" "}
                <ConversationButton
                  className="inline-button"
                  mode="enquiry"
                  ariaLabel={details("askFeesAria")}
                >
                  {details("askTeam")}
                </ConversationButton>{" "}
                {details("feesOptions")}
              </dd>
            </div>
          </dl>

          {service.secondaryLink && (
            <Link href={service.secondaryLink.href} className="text-link">
              {details("secondaryCorporate")} <ArrowRight size={15} aria-hidden="true" />
            </Link>
          )}
          <CrisisNotice context={service.crisisLead} />
        </aside>
      </section>

      <FirstSession note={service.firstSessionNote} />

      {service.id === "assessments" && <AssessmentTimeline />}

      <FormatCompare formats={service.formats} />

      {service.concerns && service.concerns.length > 0 && (
        <ConcernLinks concerns={service.concerns} />
      )}

      <ServiceFaq items={service.faq} formats={localizedFormats} copy={serviceFaqCopy} />

      <ReferralBlock />

      {related.length > 0 && (
        <section className="related-services section-pad">
          <span className="eyebrow">{details("related")}</span>
          <h2>{details("otherWays")}</h2>
          <div className="related-grid">
            {related.map((item) => (
              <Link key={item.id} href={`/services/${item.id}`} className="related-card">
                <span aria-hidden="true">{item.n}</span>
                <h3>{item.cardTitle}</h3>
                <p>{item.cardDescription}</p>
                <p className="related-who"><strong>{details("whoMaySupportColon")}</strong> {item.who}</p>
                <span className="text-link">
                  {details("readMore")} <ArrowRight size={14} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <CtaBand
        eyebrow={details("ctaEyebrow")}
        title={details.rich("ctaTitle", { em: (chunks) => <em>{chunks}</em> })}
        text={details("ctaText")}
      >
        <ConversationButton mode="enquiry" ariaLabel={common("startConversation")} />
        <Link href="/book" className="button button-ghost">
          {details("howRequests")} <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </CtaBand>

      <JsonLd data={serviceJsonLd} />
      <JsonLd data={faqJsonLd} />
    </>
  );
}
