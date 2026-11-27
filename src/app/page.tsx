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
import { homepageServices } from "@/content/services";
import { directionsUrl } from "@/content/site";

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
          <span className="eyebrow"><span className="eyebrow-dot"/> A thoughtful space for wellbeing</span>
          <h1>Your mental wellbeing deserves <em>care,</em> understanding and support.</h1>
          <p className="hero-lede">Professional psychological and counselling services for individuals, couples, families, children and organisations.</p>
          <div className="hero-actions"><ConversationButton /><Link href="/services" className="button button-outline">Explore our services</Link></div>
          <div className="hero-proof"><span className="proof-flower">✳</span><p>Support that meets you with <strong>respect, care and understanding.</strong></p></div>
        </div>
        <div className="hero-visual">
          <div className="hero-photo">
            <Image
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85"
              alt="A calm, light-filled counselling room with soft natural daylight"
              fill
              priority
              sizes="(max-width: 760px) 100vw, 50vw"
            />
          </div>
          <div className="photo-caption"><span className="caption-icon"><Sprout size={20}/></span><span><strong>A space to feel heard</strong><small>Care, clarity and a way forward</small></span></div>
          <span className="hero-orbit orbit-one"/><span className="hero-orbit orbit-two"/>
        </div>
      </section>

      <section className="trust-strip"><span>Professional support</span><i/><span>Individual and family care</span><i/><span>Workplace wellbeing</span><i/><span>Psychological assessments</span></section>

      <section className="intro section-pad">
        <div className="intro-art"><div className="intro-photo" role="img" aria-label="Warm and welcoming counselling room"/><span className="art-note">A little space<br/>for what matters.</span></div>
        <div className="intro-copy"><span className="eyebrow">Welcome to Equilinks</span><h2>There is strength in <em>seeking support.</em></h2><p>Equilinks offers accessible, confidential and culturally responsive care in the Ghanaian context, focused on emotional wellbeing, mental health and healthy relationships for individuals, couples and organisations.</p><p>We will assist you in dealing with anxiety and depression; trauma, abuse and PTSD; relationship issues; substance abuse; parenting issues; stress and lifestyle management; mental health problems; mental, emotional and behavioral disorders; and disturbing life issues.</p><Link href="/about" className="text-link">Get to know us <ArrowUpRight size={16}/></Link></div>
      </section>

      <section className="services-section section-pad">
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
        <div className="center-action"><Link href="/services" className="button button-outline">View all services <ArrowRight size={16}/></Link></div>
      </section>

      <section className="feature-band">
        <div className="feature-image" role="img" aria-label="Quiet natural interior with plants"/>
        <div className="feature-copy"><span className="eyebrow">For organisations</span><h2>Healthier workplaces begin with <em>supported people.</em></h2><p>Our corporate Employee Assistance Programme offering helps organisations take a more intentional approach to employee wellbeing.</p><Link href="/corporate-eap" className="button button-light">Explore corporate wellbeing <ArrowRight size={16}/></Link></div>
      </section>

      <section className="approach section-pad">
        <SectionTitle eyebrow="Our approach" title={<>Professional care, with a <em>human touch.</em></>} text="We believe meaningful support begins with listening. Our approach is grounded in respect for each person's circumstances, strengths and goals."/>
        <div className="approach-points"><div><HeartHandshake/><h3>Respectful</h3><p>Every person deserves to be heard without judgement.</p></div><div><Brain/><h3>Thoughtful</h3><p>Care should be considered, professional and responsive to individual needs.</p></div><div><Users/><h3>Collaborative</h3><p>We work with people, families and organisations towards practical next steps.</p></div></div>
      </section>

      <section className="founder section-pad">
        <div className="founder-photo" role="img" aria-label="Portrait placeholder for Equilinks lead expert"/>
        <div className="founder-copy"><span className="eyebrow">Meet the expert</span><h2>Professional guidance, <em>human understanding.</em></h2><p>Dr. May is a Doctor of Psychology with a PhD in Clinical Psychology and the Founder and CEO of EQUILINKS Counselling and Psychological Services. A registered member of the Ghana Psychological Association (GPA) and licensed to practise by the Ghana Psychology Council (GPC), Dr. May brings clinical, organisational, teaching and consulting experience to the practice.</p><Link href="/about#team" className="text-link">View expert profile <ArrowUpRight size={16}/></Link></div>
      </section>

      <section className="resources-section section-pad">
        <SectionTitle eyebrow="Ideas and understanding" title={<>A resource for your <em>wellbeing.</em></>} text="Explore accessible information that can help you understand mental health, relationships and everyday wellbeing."/>
        <div className="resource-grid"><Link href="/resources" className="resource-card"><span className="resource-kicker">Understanding wellbeing</span><h3>Making space for your emotional wellbeing</h3><span className="card-link">Explore resources <ArrowUpRight size={15}/></span></Link><Link href="/resources" className="resource-card resource-card-alt"><span className="resource-kicker">Relationships</span><h3>Small steps towards healthier communication</h3><span className="card-link">Explore resources <ArrowUpRight size={15}/></span></Link><Link href="/resources" className="resource-card resource-card-third"><span className="resource-kicker">Parenting & development</span><h3>Supporting children through change</h3><span className="card-link">Explore resources <ArrowUpRight size={15}/></span></Link></div>
      </section>

      <section className="location-section section-pad" id="location">
        <div className="location-copy">
          <span className="eyebrow"><MapPin size={14}/> Find Equilinks</span>
          <h2>A calm space, <em>within reach.</em></h2>
          <p>You can find us at No. 3 4th Link (Chapel Square), Sakumono, GT-375-7186.</p>
          <div className="location-address"><MapPin size={18}/><span><strong>No. 3 4th Link (Chapel Square)</strong><small>Sakumono, GT-375-7186 · Greater Accra, Ghana</small></span></div>
          <a className="button button-primary" href={directionsUrl} target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={16} aria-hidden="true"/></a>
        </div>
        <div className="map-frame">
          <MapFacade />
          <div className="map-caption"><span><strong>Equilinks</strong><small>Sakumono · Greater Accra</small></span><MapPin size={20}/></div>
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
          <NextSteps />
          <CrisisNotice />
          <Link href="/book" className="text-link">How appointment requests work <ArrowUpRight size={16} aria-hidden="true"/></Link>
        </div>
      </section>
    </>
  );
}
