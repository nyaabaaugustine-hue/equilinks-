import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, HeartHandshake, Sprout, Users, Brain, MapPin } from "lucide-react";
import { SectionTitle } from "@/components/SectionTitle";
import { ServiceCard } from "@/components/ServiceCard";
import { ConversationButton } from "@/components/ConversationButton";
import { MapFacade } from "@/components/MapFacade";
import { CrisisNotice } from "@/components/CrisisNotice";
import { NextSteps } from "@/components/NextSteps";
import { homepageServices, concerns } from "@/content/services";
import { directionsUrl, fullAddress } from "@/content/site";

export const metadata: Metadata = {
  title: "Counselling & Psychological Services in Accra",
  description:
    "Confidential counselling, psychological assessment and workplace wellbeing support in Sakumono, Accra. Request an appointment with Equilinks.",
  alternates: { canonical: "/" }
};

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow"><span className="eyebrow-dot" aria-hidden="true" /> A thoughtful space for wellbeing</span>
          <h1>Your mental wellbeing deserves <em>care,</em> understanding and support.</h1>
          <p className="hero-lede">Professional psychological and counselling services for individuals, couples, families, children and organisations.</p>
          <div className="hero-actions">
            <ConversationButton />
            <Link href="/services" className="button button-outline">Explore our services</Link>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-photo">
            <Image
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85"
              alt=""
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 48vw"
            />
          </div>
          <div className="photo-caption">
            <span className="caption-icon"><Sprout size={20} aria-hidden="true"/></span>
            <span><strong>A space to feel heard</strong><small>Care, clarity and a way forward</small></span>
          </div>
          <span className="hero-orbit orbit-one" aria-hidden="true"/><span className="hero-orbit orbit-two" aria-hidden="true"/>
        </div>
      </section>

      <section className="trust-strip" aria-label="Practice facts">
        <span>Registered in Ghana</span>
        <span><i aria-hidden="true"/>Practising since 2011</span>
        <span><i aria-hidden="true"/>In-person and online</span>
        <span><i aria-hidden="true"/>EAP provider since 2011</span>
      </section>

      <section className="intro section-pad">
        <div className="intro-art">
          <div className="intro-photo" aria-hidden="true"/>
          <span className="art-note">A little space<br/>for what matters.</span>
        </div>
        <div className="intro-copy">
          <span className="eyebrow">Welcome to Equilinks</span>
          <h2>There is strength in <em>seeking support.</em></h2>
          <p>Equilinks offers accessible, confidential and culturally responsive care in the Ghanaian context, focused on emotional wellbeing, mental health and healthy relationships for individuals, couples and organisations.</p>
          <p>People come to the practice for many different reasons. Some of the concerns we can discuss with you:</p>
          <ul className="concern-list">
            {concerns.map((concern) => (
              <li key={concern}>{concern}</li>
            ))}
          </ul>
          <Link href="/about" className="text-link">Get to know us <ArrowUpRight size={16} aria-hidden="true"/></Link>
        </div>
      </section>

      <section className="services-section section-pad" id="services">
        <SectionTitle eyebrow="How we can help" title={<>Care shaped around <em>your needs.</em></>} text="Explore our psychological and counselling services, designed to support people through different stages and experiences of life." centered/>
        <div className="services-grid">
          {homepageServices.map((service) => (
            <ServiceCard
              key={service.id}
              number={service.n}
              title={service.cardTitle}
              description={service.cardDescription}
              href={`/services/${service.id}`}
            />
          ))}
        </div>
        <div className="center-action"><Link href="/services" className="button button-outline">View all services <ArrowRight size={16} aria-hidden="true"/></Link></div>
      </section>

      <section className="feature-band">
        <div className="feature-image" aria-hidden="true"/>
        <div className="feature-copy">
          <span className="eyebrow">For organisations</span>
          <h2>Healthier workplaces begin with <em>supported people.</em></h2>
          <p>Our corporate Employee Assistance Programme offering helps organisations take a more intentional approach to employee wellbeing.</p>
          <ul className="proof-row">
            <li><strong>2011</strong>EAP provider since</li>
            <li><strong>2</strong>On-site and clinic-based</li>
            <li><strong>Aggregate</strong>Reporting only</li>
          </ul>
          <Link href="/corporate-eap" className="button button-light">Explore corporate wellbeing <ArrowRight size={16} aria-hidden="true"/></Link>
        </div>
      </section>

      <section className="approach section-pad" id="approach">
        <SectionTitle eyebrow="Our approach" title={<>Professional care, with a <em>human touch.</em></>} text="We believe meaningful support begins with listening. Our approach is grounded in respect for each person's circumstances, strengths and goals."/>
        <div className="approach-points">
          <div><HeartHandshake aria-hidden="true"/><h3>Respectful</h3><p>Every person deserves to be heard without judgement.</p></div>
          <div><Brain aria-hidden="true"/><h3>Thoughtful</h3><p>Care should be considered, professional and responsive to individual needs.</p></div>
          <div><Users aria-hidden="true"/><h3>Collaborative</h3><p>We work with people, families and organisations towards practical next steps.</p></div>
        </div>
      </section>

      <section className="expert-section section-pad" id="team">
        <div className="expert-portrait" aria-hidden="true">
          <span className="monogram">DM</span>
        </div>
        <div className="expert-content">
          <span className="eyebrow">Meet the expert</span>
          <h2>Professional guidance, <em>human understanding.</em></h2>
          <p className="expert-intro">Dr. May is a Doctor of Psychology with a PhD in Clinical Psychology and the Founder and CEO of EQUILINKS Counselling and Psychological Services.</p>
          <dl className="credential-list">
            <div><dt>Registration</dt><dd>Ghana Psychological Association (GPA) member</dd></div>
            <div><dt>Licence</dt><dd>Licensed to practise by the Ghana Psychology Council (GPC)</dd></div>
            <div><dt>Experience</dt><dd>Clinical, organisational, teaching and consulting practice</dd></div>
          </dl>
          <p className="expert-note">An EAP provider since 2011 across corporate, banking, academic and institutional sectors. <Link href="/corporate-eap">Read about corporate EAP</Link>.</p>
          <Link href="/about#team" className="text-link">View full profile <ArrowUpRight size={16} aria-hidden="true"/></Link>
        </div>
      </section>

      <section className="resources-section section-pad" id="resources">
        <SectionTitle eyebrow="Ideas and understanding" title={<>A resource for your <em>wellbeing.</em></>} text="Accessible information about mental health, relationships and everyday wellbeing, reviewed by a qualified professional before it is published."/>
        <div className="resource-single">
          <div>
            <span className="resource-status">Editorial in preparation</span>
            <h3>Articles and practical guides are being prepared.</h3>
            <p>Every piece is reviewed by an appropriately qualified professional before it appears here. In the meantime, the practice is glad to answer a question directly.</p>
            <p>Nothing published here replaces individual assessment or care.</p>
          </div>
          <div>
            <Link href="/contact" className="button button-outline">Suggest a topic</Link>
          </div>
        </div>
      </section>

      <section className="location-section section-pad" id="location">
        <div className="location-copy">
          <span className="eyebrow"><MapPin size={14} aria-hidden="true"/> Find Equilinks</span>
          <h2>A calm space, <em>within reach.</em></h2>
          <p>The practice is in Sakumono, Greater Accra, with appointments in person and online where appropriate. Directions open in Google Maps.</p>
          <ul className="location-notes">
            <li>No. 3 4th Link (Chapel Square), Sakumono</li>
            <li>Greater Accra, Ghana · GT-375-7186</li>
            <li>Monday–Friday 9 AM–5 PM · Saturday &amp; Sunday 1 PM–5 PM</li>
          </ul>
          <a className="button button-primary" href={directionsUrl} target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={16} aria-hidden="true"/></a>
        </div>
        <div>
          <div className="map-frame">
            <MapFacade />
            <div className="map-caption"><span><strong>Equilinks</strong><small>{fullAddress}</small></span><MapPin size={20} aria-hidden="true"/></div>
          </div>
          <p className="map-address-plain">Address: {fullAddress}</p>
        </div>
      </section>

      <section className="conversation-wrap section-pad" id="book">
        <div className="conversation-invite">
          <span className="eyebrow">Whenever you feel ready</span>
          <h2>You do not have to figure <em>everything out</em> alone.</h2>
          <p>Start with a conversation. We can help you understand the options available.</p>
          <p>Please share only the contact details needed to arrange an appointment. Do not include diagnoses, trauma histories or other sensitive clinical information.</p>
          <ConversationButton ariaLabel="Start a conversation about an appointment" />
          <p className="small-note">Submitting a request does not confirm an appointment. The practice will respond to discuss availability.</p>

          <hr className="invite-divider" />

          <NextSteps />
          <CrisisNotice />
          <Link href="/book" className="text-link">How appointment requests work <ArrowUpRight size={16} aria-hidden="true"/></Link>
        </div>

        <ul className="where-next" aria-label="Where to next">
          <li><Link href="/services">All services <ArrowRight size={15} aria-hidden="true"/></Link></li>
          <li><Link href="/corporate-eap">Corporate EAP <ArrowRight size={15} aria-hidden="true"/></Link></li>
          <li><Link href="/faq">Questions &amp; answers <ArrowRight size={15} aria-hidden="true"/></Link></li>
        </ul>
      </section>
    </>
  );
}
