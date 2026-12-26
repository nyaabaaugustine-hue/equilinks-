import type { Metadata } from "next";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { ArrowRight, ArrowUpRight, Brain, HeartHandshake, MapPin, Users } from "lucide-react";
import { ConcernRibbon } from "@/components/ConcernRibbon";
import { CrisisNotice } from "@/components/CrisisNotice";
import { CtaBand } from "@/components/CtaBand";
import { LocationMap } from "@/components/LocationMap";
import { PathwayTheatre } from "@/components/PathwayTheatre";
import { NextSteps } from "@/components/NextSteps";
import { ProcessSteps } from "@/components/ProcessSteps";
import { ServiceIndex } from "@/components/ServiceIndex";
import { StoriesGrid } from "@/components/NewsStories";
import { StatsBand } from "@/components/StatsBand";
import { ConversationButton } from "@/components/ConversationButton";
import { SectionTitle } from "@/components/SectionTitle";
import { homepageServices, concerns, pathwayCountLabel, services } from "@/content/services";
import { directionsUrl, site, telHref } from "@/content/site";
import { localeAlternates } from "@/lib/localeMetadata";
import { getLocale } from "next-intl/server";
import { localizeConcerns, localizeServices } from "@/content/serviceTranslations";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: "Counselling & Psychological Services in Accra",
    description:
      "Confidential counselling, psychological assessment and workplace wellbeing support in Sakumono, Accra. Request an appointment with Equilinks.",
    alternates: localeAlternates("/", locale)
  };
}

export default async function HomePage() {
  const locale = await getLocale();
  const localizedServices = localizeServices(services, locale);
  const localizedHomepageServices = localizeServices(homepageServices, locale);
  const localizedConcerns = localizeConcerns(concerns, locale);
  return (
    <>
      <section className="hero-v2">
        <div className="hero-v2-backdrop" aria-hidden="true">
          <Image src="/images/psychometric-feature.jpg?v=20261226" alt="" fill priority sizes="100vw" />
        </div>
        <div className="hero-v2-scrim" aria-hidden="true" />
        <div className="hero-v2-glow" aria-hidden="true" />
        <div className="hero-v2-grid">
          <div className="hero-v2-copy">
            <span className="eyebrow eyebrow--light">
              <span className="eyebrow-dot" aria-hidden="true" /> Counselling &amp; psychological services
            </span>
            <h1>
              Care for the mind, <em>shaped around you.</em>
            </h1>
            <p className="hero-v2-lede">
              Professional psychological and counselling services for individuals, couples,
              families, children and organisations, in Sakumono and online.
            </p>
            <div className="hero-v2-actions">
              <ConversationButton />
              <Link href="/services" className="button button-ghost">
                Explore our services <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
            <p className="hero-v2-micro">
              Registered in Ghana <span aria-hidden="true">·</span> EAP provider since {site.established}{" "}
              <span aria-hidden="true">·</span> In person and online
            </p>
          </div>

          <figure className="hero-v2-media">
            <Image
              src="/images/practice-building.jpg?v=20261226"
              alt=""
              fill
              priority
              sizes="(max-width: 720px) 88vw, (max-width: 1120px) 669px, 550px"
            />
            <figcaption className="hero-v2-badge">
              <span className="hero-v2-badge-num">{pathwayCountLabel}</span>
              <span>
                Support pathways
                <small>For people, families and organisations</small>
              </span>
            </figcaption>
            <span className="hero-v2-tag">
              <MapPin size={13} aria-hidden="true" /> Sakumono, Accra
            </span>
          </figure>
        </div>
        <ul className="hero-v2-facts" aria-label="Ways the practice works">
          <li><strong>Confidential</strong><span>Private rooms and online where appropriate</span></li>
          <li><strong>Registered</strong><span>A duly registered practice in Ghana</span></li>
          <li><strong>Established</strong><span>Practising since {site.established}</span></li>
          <li><strong>Organisational</strong><span>EAP for workplaces and institutions</span></li>
        </ul>
      </section>

      <ConcernRibbon items={localizedConcerns} />

      <PathwayTheatre services={localizedServices} />

      <section className="pathway-video section-pad" aria-labelledby="pathway-video-title">
        <div className="pathway-video-shell">
          <div className="pathway-video-frame">
            <video
              className="pathway-video-player"
              src="/videos/pathways-intro.mp4"
              autoPlay
              muted
              loop
              playsInline
              controls
              preload="auto"
            />
          </div>
          <div className="pathway-video-copy">
            <span className="eyebrow">Inside the practice</span>
            <h2 id="pathway-video-title">
              A closer look at <em>our care.</em>
            </h2>
            <p>
              A short introduction to the practice, the team and the kinds of support available,
              for individuals, families and organisations.
            </p>
          </div>
        </div>
      </section>

      <section className="statement section-pad">
        <div className="statement-head">
          <span className="section-index" aria-hidden="true">01</span>
          <div>
            <span className="eyebrow">Welcome to Equilinks</span>
            <h2>
              There is strength in <em>seeking support.</em>
            </h2>
          </div>
        </div>
        <div className="statement-body">
          <div className="statement-copy">
            <p className="statement-lede">
              Equilinks offers accessible, confidential and culturally responsive care in the
              Ghanaian context, focused on emotional wellbeing, mental health and healthy
              relationships for individuals, couples and organisations.
            </p>
            <p>
              People come to the practice for many different reasons. Some of the concerns we can
              discuss with you:
            </p>
            <ul className="concern-list concern-list--chips">
              {localizedConcerns.map((concern) => (
                <li key={concern}>{concern}</li>
              ))}
            </ul>
            <Link href="/about" className="link-arrow">
              Get to know the practice <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="statement-media">
            <div className="statement-photo" aria-hidden="true">
              <Image
                src="/images/equilinks-mark.jpg"
                alt=""
                fill
                sizes="(max-width: 1024px) 100vw, 430px"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="index-section section-pad" id="services">
        <SectionTitle
          index="02"
          eyebrow="How we can help"
          title={<>Care shaped around <em>your needs.</em></>}
          text="Six support pathways, each beginning with listening. Open one to see what it can include, who it is for and how to start."
          action={
            <Link href="/services" className="link-arrow">
              All services <ArrowRight size={15} aria-hidden="true" />
            </Link>
          }
        />
        <ServiceIndex services={localizedHomepageServices} />
        <p className="index-note">
          Also offered: <Link href="/services/groups">group support</Link> and{" "}
          <Link href="/services/workplace">workplace wellbeing</Link> for organisations.
        </p>
      </section>

      <StatsBand />

      <section className="corporate-band">
        <div className="corporate-band-media">
          <Image
            src="/images/workspace.jpg"
            alt="A calm, modern workplace interior with natural light"
            fill
            sizes="(max-width: 1024px) 100vw, (max-width: 1600px) 50vw, 800px"
          />
        </div>
        <div className="corporate-band-copy">
          <span className="eyebrow eyebrow--light">For organisations</span>
          <h2>
            Healthier workplaces begin with <em>supported people.</em>
          </h2>
          <p>
            Our corporate Employee Assistance Programme helps organisations take a more
            intentional approach to employee wellbeing, delivered on-site or clinic-based.
          </p>
          <ul className="corporate-points">
            <li>Employee assistance programmes</li>
            <li>Counselling for staff and leadership</li>
            <li>Workplace mental-health training</li>
          </ul>
          <Link href="/corporate-eap" className="button button-light">
            Explore corporate wellbeing <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <ProcessSteps />

      <section className="approach section-pad" id="approach">
        <SectionTitle
          index="03"
          eyebrow="Our approach"
          title={<>Professional care, with a <em>human touch.</em></>}
          text="Meaningful support begins with listening. Our approach is grounded in respect for each person's circumstances, strengths and goals."
        />
        <div className="approach-points">
          <div>
            <HeartHandshake aria-hidden="true" />
            <h3>Respectful</h3>
            <p>Every person deserves to be heard without judgement.</p>
          </div>
          <div>
            <Brain aria-hidden="true" />
            <h3>Thoughtful</h3>
            <p>Care should be considered, professional and responsive to individual needs.</p>
          </div>
          <div>
            <Users aria-hidden="true" />
            <h3>Collaborative</h3>
            <p>We work with people, families and organisations towards practical next steps.</p>
          </div>
        </div>
      </section>

      <section className="expert-section" id="team">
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
          <span className="expert-portrait-caption">Founder &amp; CEO</span>
        </div>
        <div className="expert-content">
          <span className="eyebrow">Meet the expert</span>
          <h2>
            Professional guidance, <em>human understanding.</em>
          </h2>
          <p className="expert-intro">Dr. May holds a PhD in Clinical Psychology.</p>
          <dl className="credential-list">
            <div><dt>Registration</dt><dd>Ghana Psychological Association (GPA) member</dd></div>
            <div><dt>Licence</dt><dd>Licensed to practise by the Ghana Psychology Council (GPC)</dd></div>
            <div><dt>Experience</dt><dd>Clinical, organisational, teaching and consulting practice</dd></div>
          </dl>
          <p className="expert-note">
            An EAP provider since {site.established} across corporate, banking, academic and
            institutional sectors. <Link href="/corporate-eap">Read about corporate EAP</Link>.
          </p>
          <Link href="/about#team" className="link-arrow">
            View full profile <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="news-stories section-pad" id="stories">
        <SectionTitle
          index="04"
          eyebrow="News and stories"
          title={<>Moments from <em>the practice.</em></>}
          text="A look at our spaces, our work and the people we support."
          action={
            <Link href="/news-and-stories" className="link-arrow">
              All stories <ArrowRight size={15} aria-hidden="true" />
            </Link>
          }
        />
        <StoriesGrid />
      </section>

      <section className="resources-section section-pad" id="resources">
        <SectionTitle
          index="05"
          eyebrow="Ideas and understanding"
          title={<>A resource for your <em>wellbeing.</em></>}
          text="Accessible information about mental health, relationships and everyday wellbeing, reviewed by a qualified professional before it is published."
        />
        <div className="resource-single">
          <div>
            <span className="resource-status">Editorial in preparation</span>
            <h3>Articles and practical guides are being prepared.</h3>
            <p>
              Every piece is reviewed by an appropriately qualified professional before it
              appears here. In the meantime, the practice is glad to answer a question directly.
            </p>
            <p>Nothing published here replaces individual assessment or care.</p>
          </div>
          <div className="resource-aside">
            <figure className="resource-figure">
              <Image
                src="/images/editorial-writing.png"
                alt="An illustration of a woman writing an article beside a large newspaper page"
                width={740}
                height={740}
                sizes="(max-width: 1024px) 80vw, 340px"
              />
            </figure>
            <Link href="/contact" className="button button-outline">Suggest a topic</Link>
          </div>
        </div>
      </section>

      <section className="location-section section-pad" id="location">
        <div className="location-backdrop" aria-hidden="true">
          <Image
            src="/images/hero-room.jpg"
            alt=""
            fill
            sizes="100vw"
          />
        </div>
        <div className="location-copy">
          <span className="eyebrow"><MapPin size={14} aria-hidden="true" /> Find Equilinks</span>
          <h2>A calm space, <em>within reach.</em></h2>
          <p>
            The practice is in Sakumono, Greater Accra, with appointments in person and online
            where appropriate. Directions open in Google Maps.
          </p>
          <ul className="location-notes">
            <li>{site.address.line1}, {site.address.locality}</li>
            <li>{site.address.region}, {site.address.country} · {site.address.postalCode}</li>
            <li>{site.hoursSummary}</li>
            <li><a href={telHref(site.phones[0])}>{site.phones[0]}</a></li>
          </ul>
          <div className="location-actions">
            <a className="button button-primary" href={directionsUrl} target="_blank" rel="noreferrer">
              Get directions <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <Link href="/contact" className="button button-outline">Contact the practice</Link>
          </div>
        </div>
        <LocationMap />
      </section>

      <CtaBand
        eyebrow="Whenever you feel ready"
        title={<>You do not have to figure <em>everything out</em> alone.</>}
        text="Start with a conversation. We can help you understand the options available, without any obligation to book."
        photo="/images/cta-section-bg.jpg"
        artwork="/images/cta-wellbeing-poster.jpg"
      >
        <ConversationButton ariaLabel="Start a conversation about an appointment" />
        <Link href="/book" className="button button-ghost">
          How requests work <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </CtaBand>

      <section className="home-assurance section-pad">
        <div className="home-assurance-grid">
          <NextSteps />
          <CrisisNotice />
        </div>
        <ul className="where-next" aria-label="Where to next">
          <li><Link href="/services">All services <ArrowRight size={15} aria-hidden="true" /></Link></li>
          <li><Link href="/corporate-eap">Corporate EAP <ArrowRight size={15} aria-hidden="true" /></Link></li>
          <li><Link href="/faq">Questions &amp; answers <ArrowRight size={15} aria-hidden="true" /></Link></li>
          <li><Link href="/news-and-stories">News &amp; stories <ArrowRight size={15} aria-hidden="true" /></Link></li>
          <li><Link href="/contact">Contact <ArrowRight size={15} aria-hidden="true" /></Link></li>
        </ul>
      </section>
    </>
  );
}
