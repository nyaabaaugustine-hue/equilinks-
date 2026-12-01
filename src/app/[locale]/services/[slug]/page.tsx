import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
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
import { ServiceFaq, serviceFaqEntries } from "@/components/ServiceFaq";
import { ServiceRouter } from "@/components/ServiceRouter";
import { ServiceStickyBar } from "@/components/ServiceStickyBar";
import { getService, services } from "@/content/services";
import { site, telHref } from "@/content/site";
import { localeAlternates } from "@/lib/localeMetadata";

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
  const service = getService(slug);
  if (!service) return {};

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: localeAlternates(`/services/${service.id}`, locale),
    openGraph: {
      title: `${service.metaTitle} | ${site.name}`,
      description: service.metaDescription,
      url: `/services/${service.id}`
    }
  };
}

export default async function ServiceDetailPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = service.related
    .map((id) => getService(id))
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
    mainEntity: serviceFaqEntries(service.faq, service.formats).map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a }
    }))
  };

  return (
    <>
      <Breadcrumbs items={[{ label: "Services", href: "/services" }, { label: service.title }]} />

      <ServiceRouter />

      <nav className="sibling-switcher" aria-label="All services">
        <span className="eyebrow">All support pathways</span>
        <ul>
          {services.map((item) => (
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
          <span className="eyebrow">Support pathway {service.n}</span>
          <h1>{accentTitle(service.title)}</h1>
          <p className="service-detail-lede">{service.intro}</p>
          <div className="hero-actions">
            <ConversationButton
              service={service.bookingOption}
              ariaLabel={`Start a conversation about ${service.title}`}
            />
            <a href={telHref(site.phones[0])} className="button button-outline">
              <Phone size={15} aria-hidden="true" /> Call {site.phones[0]}
            </a>
          </div>
          <p className="service-detail-note">
            Submitting a request does not confirm an appointment; the team will follow up to discuss availability.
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
          <span className="eyebrow">What this can include</span>
          <h2>Support shaped around <em>your situation.</em></h2>
          <ul className="detail-list">
            {service.includes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <aside className="detail-facts" aria-label="Service details">
          <span className="eyebrow">At a glance</span>
          <dl>
            <div className="fact-row">
              <dt>Format</dt>
              <dd>{service.formats.join(" · ")}</dd>
            </div>
            <div className="fact-row">
              <dt>Who it may support</dt>
              <dd>{service.who}</dd>
            </div>
            <div className="fact-row">
              <dt>Session length</dt>
              <dd>Confirmed with the practice before booking</dd>
            </div>
            <div className="fact-row">
              <dt>Fees</dt>
              <dd>
                Confirmed by the practice before an appointment is booked.{" "}
                <ConversationButton
                  className="inline-button"
                  mode="enquiry"
                  ariaLabel="Ask the team about fees and payment options"
                >
                  Ask the team
                </ConversationButton>{" "}
                for current fees and payment options.
              </dd>
            </div>
          </dl>

          {service.secondaryLink && (
            <Link href={service.secondaryLink.href} className="text-link">
              {service.secondaryLink.label} <ArrowRight size={15} aria-hidden="true" />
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

      <ServiceFaq items={service.faq} formats={service.formats} />

      <ReferralBlock />

      {related.length > 0 && (
        <section className="related-services section-pad">
          <span className="eyebrow">Related support</span>
          <h2>Other ways we can help</h2>
          <div className="related-grid">
            {related.map((item) => (
              <Link key={item.id} href={`/services/${item.id}`} className="related-card">
                <span aria-hidden="true">{item.n}</span>
                <h3>{item.cardTitle}</h3>
                <p>{item.cardDescription}</p>
                <p className="related-who"><strong>Who it may support:</strong> {item.who}</p>
                <span className="text-link">
                  Read more <ArrowRight size={14} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <CtaBand
        eyebrow="Not sure which service fits?"
        title={<>Tell us what is happening, in <em>your own words.</em></>}
        text="The team can guide your enquiry and suggest a starting point, with no obligation to book."
      >
        <ConversationButton mode="enquiry" ariaLabel="Start a conversation with Equilinks" />
        <Link href="/book" className="button button-ghost">
          How requests work <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </CtaBand>

      <ServiceStickyBar service={service} />
      <div className="service-sticky-spacer" aria-hidden="true" />

      <JsonLd data={serviceJsonLd} />
      <JsonLd data={faqJsonLd} />
    </>
  );
}
