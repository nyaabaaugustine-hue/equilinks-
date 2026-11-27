import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionTitle } from "@/components/SectionTitle";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ConversationButton } from "@/components/ConversationButton";
import { services, concerns } from "@/content/services";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Counselling, couples and family support, child and adolescent services, psychological assessment and workplace wellbeing, delivered in Accra and online.",
  alternates: { canonical: "/services" }
};

export default function ServicesPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Services" }]} />

      <section className="page-hero">
        <span className="eyebrow">Our services</span>
        <h1>Support for the <em>whole person.</em></h1>
        <p>Different people need different kinds of support. Explore our services and contact us to discuss the most appropriate next step.</p>
      </section>

      <section className="service-stories section-pad">
        <SectionTitle
          eyebrow="Areas of support"
          title={<>A considered approach to <em>care.</em></>}
          text="Every pathway begins with listening. Explore the areas below, or simply get in touch and we will help you find the right starting point."
        />
        <div className="stories-list">
          {services.map((service) => (
            <article className="service-story" id={service.id} key={service.id}>
              <div className="story-media">
                <Image src={service.image} alt={service.alt} fill sizes="(max-width: 760px) 100vw, 50vw" />
                <span className="story-number" aria-hidden="true">{service.n}</span>
              </div>
              <div className="story-body">
                <span className="eyebrow">Support pathway {service.n}</span>
                <h2>
                  <Link href={`/services/${service.id}`}>{service.title}</Link>
                </h2>
                <p>{service.desc}</p>
                <p className="story-who"><strong>Who it may support:</strong> {service.who}</p>
                <Link href={`/services/${service.id}`} className="text-link">Explore this service <ArrowRight size={15} aria-hidden="true"/></Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="help-section section-pad">
        <div className="help-intro">
          <span className="eyebrow">Areas we can help with</span>
          <h2>Some of the concerns people bring</h2>
          <p>If you are unsure where to start, these are some of the concerns people bring to Equilinks. You do not need to have the words yet to reach out.</p>
          <ConversationButton className="text-link" mode="enquiry" ariaLabel="Start a conversation with the Equilinks team" />
        </div>
        <ul className="topic-list">
          {concerns.map((concern) => (
            <li className="topic-pill" key={concern}>{concern}</li>
          ))}
        </ul>
      </section>

      <section className="closing-cta">
        <h2>Not sure where to begin?</h2>
        <p>Tell us what kind of support you are looking for and our team can guide your enquiry.</p>
        <ConversationButton mode="enquiry" ariaLabel="Start a conversation with Equilinks" />
      </section>
    </>
  );
}
