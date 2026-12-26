import type { Metadata } from "next";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ConversationButton } from "@/components/ConversationButton";
import { CtaBand } from "@/components/CtaBand";
import { services, concerns } from "@/content/services";
import { localeAlternates } from "@/lib/localeMetadata";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: "Our Services",
    description:
      "Counselling, couples and family support, child and adolescent services, psychological assessment and workplace wellbeing, delivered in Accra and online.",
    alternates: localeAlternates("/services", locale)
  };
}

export default function ServicesPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Services" }]} />

      <section className="page-hero page-hero--mark">
        <div className="page-hero-mark" aria-hidden="true">
          <Image src="/images/services-art.jpg" alt="" fill sizes="(max-width: 860px) 170px, 320px" />
        </div>
        <span className="eyebrow">Our services</span>
        <h1>Support for the <em>whole person.</em></h1>
        <p>Different people need different kinds of support. Every pathway begins with listening: explore the six areas below, or get in touch and we will help you find the right starting point.</p>
        <ul className="jump-list" aria-label="Jump to a service">
          {services.map((service) => (
            <li key={service.id}>
              <a href={`#${service.id}`}>{service.cardTitle}</a>
            </li>
          ))}
        </ul>
      </section>

      <section className="service-stories section-pad">
        <div className="stories-list">
          {services.map((service) => (
            <article className="service-story" id={service.id} key={service.id}>
              <div className="story-body">
                <span className="eyebrow">Support pathway {service.n}</span>
                <h2>
                  <Link href={`/services/${service.id}`}>{service.title}</Link>
                </h2>
                <p>{service.desc}</p>
                <p className="story-who"><strong>Who it may support:</strong> {service.who}</p>
                <Link href={`/services/${service.id}`} className="text-link">Explore this service <ArrowRight size={15} aria-hidden="true"/></Link>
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
          <span className="eyebrow">Areas we can help with</span>
          <h2>Some of the concerns people bring</h2>
          <p>If you are unsure where to start, these are some of the concerns people bring to Equilinks. You do not need to have the words yet to reach out.</p>
          <ConversationButton className="text-link" mode="enquiry" ariaLabel="Start a conversation with the Equilinks team" />
        </div>
        <ul className="topic-list">
          {concerns.map((concern) => (
            <li className="topic-item" key={concern}>{concern}</li>
          ))}
        </ul>
      </section>

      <CtaBand
        eyebrow="Not sure where to begin?"
        title={<>Tell us what kind of support you are <em>looking for.</em></>}
        text="The team can guide your enquiry and explain what happens next, without any obligation to book."
        photo="/images/practice-building.jpg?v=20261226"
      >
        <ConversationButton mode="enquiry" ariaLabel="Start a conversation with Equilinks" />
        <Link href="/book" className="button button-ghost">
          How requests work <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </CtaBand>
    </>
  );
}
