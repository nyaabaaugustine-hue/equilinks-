import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";
import { ArrowUp, Clock, Mail, MapPin, Phone } from "lucide-react";
import { ConversationButton } from "@/components/ConversationButton";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { CrisisNotice } from "@/components/CrisisNotice";
import { fullAddress, site, telHref } from "@/content/site";
import { legalLinks } from "@/content/navigation";

export async function Footer() {
  const t = await getTranslations("Navigation");
  const common = await getTranslations("Common");
  return (
    <footer className="footer">
      <div className="footer-invite">
        <div>
          <span className="eyebrow eyebrow--light">{common("footerInviteEyebrow")}</span>
          <p className="footer-invite-line">
            {common("footerInviteCopy")}
          </p>
        </div>
        <ConversationButton className="button button-light" />
      </div>

      <div className="footer-top">
        <div>
          <Link href="/" className="brand footer-brand" aria-label={common("homeAria")}>
            <span className="brand-mark" aria-hidden="true" />
            <span className="brand-copy">
              <strong>equilinks</strong>
            </span>
          </Link>
          <p className="footer-note">{common("footerNote")}</p>
          <p className="footer-est">{common("practisingSince", { year: site.established })}</p>
        </div>

        <nav aria-label="Footer">
          <h4>{common("explore")}</h4>
          <ul className="footer-links">
            <li><LanguageSwitcher /></li>
            <li><Link href="/about">About Equilinks</Link></li>
            <li><Link href="/services">Our Services</Link></li>
            <li><Link href="/corporate-eap">Corporate EAP</Link></li>
            <li><Link href="/faq">Questions &amp; answers</Link></li>
            <li><Link href="/news-and-stories">News &amp; stories</Link></li>
          </ul>
        </nav>

        <div>
          <h4>{common("getInTouch")}</h4>
          <ul className="footer-contact">
            <li>
              <MapPin size={15} aria-hidden="true" />
              <span>{fullAddress}</span>
            </li>
            {site.phones.map((phone) => (
              <li key={phone}>
                <Phone size={15} aria-hidden="true" />
                <a href={telHref(phone)}>{common("callNumber", { phone })}</a>
              </li>
            ))}
            <li>
              <Mail size={15} aria-hidden="true" />
              <a href={`mailto:${site.email}`}>{common("emailAddress", { email: site.email })}</a>
            </li>
            <li>
              <Clock size={15} aria-hidden="true" />
              <span>{common("openingHours")}</span>
            </li>
          </ul>
        </div>

        <div className="footer-cta">
          <h4>{common("urgentHelp")}</h4>
          <CrisisNotice className="is-dark" />
        </div>
      </div>

      <div className="footer-mega" aria-hidden="true">equilinks</div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
        <div>
                      {legalLinks.map((link) => (
              <Link key={link.href} href={link.href}>{t(link.label)}</Link>
            ))}
          <a href="#main-content" className="footer-top-link">
            {common("backToTop")} <ArrowUp size={13} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
