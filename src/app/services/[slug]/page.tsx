import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Phone } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ConversationButton } from "@/components/ConversationButton";
import { CrisisNotice } from "@/components/CrisisNotice";
import { JsonLd } from "@/components/JsonLd";
import { getService, services } from "@/content/services";
import { site, telHref } from "@/content/site";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return services.map((service) => ({ slug: service.id }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: `/services/${service.id}` },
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
    audience: { "@type": "Audience", audienceType: service.who }
  };

  return (
    <>
      <Breadcrumbs items={[{ label: "Services", href: "/services" }, { label: service.title }]} />

      <section className="service-detail-hero">
        <div className="service-detail-copy">
          <span className="eyebrow">Support pathway {service.n}</span>
          <h1>{service.title}</h1>
          <p className="service-detail-lede">{service.intro}</p>
          <div className="hero-actions">
            <ConversationButton
              service={service.bookingOption}
              ariaLabel={`Start a conversation about ${service.title}`}
            />
            <a href={telHref(site.phones[0])} className="button button-outline">
              <Phone size={15} aria-hidden="true" /> {site.phones[0]}
            </a>
          </div>
          <p className="service-detail-note">
            Submitting a request does not confirm an appointment; the team will follow up to discuss availability.
          </p>
        </div>
        <div className="service-detail-media">
          <Image src={service.image} alt={service.alt} fill priority sizes="(max-width: 760px) 100vw, 46vw" />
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
          <div>
            <span className="eyebrow">Who it may support</span>
            <p>{service.who}</p>
          </div>
          <div>
            <span className="eyebrow">Format</span>
            <ul>
              {service.formats.map((format) => (
                <li key={format}>{format}</li>
              ))}
            </ul>
          </div>
          <div>
            <span className="eyebrow">Fees</span>
            <p>
              Fees are confirmed by the practice before an appointment is booked.{" "}
              <ConversationButton
                className="inline-button"
                mode="enquiry"
                ariaLabel="Ask the team about fees and payment options"
              >
                Ask the team
              </ConversationButton>{" "}
              for current fees and payment options.
            </p>
          </div>
          {service.secondaryLink && (
            <Link href={service.secondaryLink.href} className="text-link">
              {service.secondaryLink.label} <ArrowRight size={15} aria-hidden="true" />
            </Link>
          )}
          <CrisisNotice />
        </aside>
      </section>

      {related.length > 0 && (
        <section className="related-services section-pad">
          <span className="eyebrow">Related support</span>
          <h2>Other ways we can help</h2>
          <div className="related-grid">
            {related.map((item) => (
              <Link key={item.id} href={`/services/${item.id}`} className="related-card">
                <span aria-hidden="true">{item.n}</span>
                <h3>{item.title}</h3>
                <p>{item.cardDescription}</p>
                <span className="text-link">
                  Read more <ArrowRight size={14} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="closing-cta">
        <h2>Not sure which service fits?</h2>
        <p>Tell us what kind of support you are looking for and the team can guide your enquiry.</p>
        <ConversationButton mode="enquiry" ariaLabel="Start a conversation with Equilinks" />
      </section>

      <JsonLd data={serviceJsonLd} />
    </>
  );
}
