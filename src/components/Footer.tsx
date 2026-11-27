import Link from "next/link";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { ConversationButton } from "@/components/ConversationButton";
import { fullAddress, site, telHref } from "@/content/site";
import { legalLinks } from "@/content/navigation";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <Link href="/" className="brand footer-brand" aria-label="Equilinks home">
            <span className="brand-mark" aria-hidden="true">e</span>
            <span className="brand-copy">
              <strong>equilinks</strong>
              <small>COUNSELLING &amp; PSYCHOLOGICAL SERVICES</small>
            </span>
          </Link>
          <p className="footer-note">Thoughtful psychological care. A more supported way forward.</p>
        </div>

        <nav aria-label="Footer">
          <h4>Explore</h4>
          <ul className="footer-links">
            <li><Link href="/about">About Equilinks</Link></li>
            <li><Link href="/services">Our Services</Link></li>
            <li><Link href="/corporate-eap">Corporate EAP</Link></li>
            <li><Link href="/resources">Resources</Link></li>
            <li><Link href="/faq">Questions &amp; answers</Link></li>
          </ul>
        </nav>

        <div>
          <h4>Get in touch</h4>
          <ul className="footer-contact">
            <li>
              <MapPin size={15} aria-hidden="true" />
              <span>{fullAddress}</span>
            </li>
            {site.phones.map((phone) => (
              <li key={phone}>
                <Phone size={15} aria-hidden="true" />
                <a href={telHref(phone)}>Call {phone}</a>
              </li>
            ))}
            <li>
              <Mail size={15} aria-hidden="true" />
              <a href={`mailto:${site.email}`}>Email {site.email}</a>
            </li>
            <li>
              <Clock size={15} aria-hidden="true" />
              <span>{site.hoursSummary}</span>
            </li>
          </ul>
        </div>

        <div>
          <h4>Begin a conversation</h4>
          <p>Taking the first step can feel difficult. We are here to help you understand the next one.</p>
          <ConversationButton className="text-link" />
          <div className="footer-crisis">
            <strong>{site.crisis.heading}</strong>
            {site.crisis.line}{" "}
            <a href="tel:112">Call 112</a>
            <br />
            {site.crisis.note}
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
        <div>
          {legalLinks.map((link) => (
            <Link key={link.href} href={link.href}>{link.label}</Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
