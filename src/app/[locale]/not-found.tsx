import { Link } from "@/i18n/navigation";
import { ArrowRight } from "lucide-react";
import { site, telHref } from "@/content/site";

export default function NotFound() {
  return (
    <>
      <section className="page-hero">
        <span className="eyebrow">Page not found</span>
        <h1>We could not find <em>that page.</em></h1>
        <p>The link may be out of date. These three pages cover most of what people are looking for.</p>
        <div className="hero-actions">
          <Link href="/" className="button button-primary">
            Return home <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link href="/services" className="button button-outline">Explore services</Link>
        </div>
      </section>

      <ul className="state-cards" aria-label="Suggested pages">
        <li>
          <Link href="/services">
            <span className="eyebrow">Support</span>
            <h2>Our services</h2>
            <p>Six pathways, from individual counselling to workplace wellbeing.</p>
          </Link>
        </li>
        <li>
          <Link href="/book">
            <span className="eyebrow">Appointments</span>
            <h2>Request an appointment</h2>
            <p>What happens after you send a request, and how to prepare.</p>
          </Link>
        </li>
        <li>
          <Link href="/contact">
            <span className="eyebrow">Contact</span>
            <h2>Get in touch</h2>
            <p>Phone, email, hours and directions to Sakumono.</p>
          </Link>
        </li>
      </ul>

      <p className="state-phone">
        Need to speak to someone? <a href={telHref(site.phones[0])}>Call {site.phones[0]}</a> during opening hours.
      </p>
    </>
  );
}
