import { Link } from "@/i18n/navigation";
import { ArrowRight, Phone } from "lucide-react";
import { ConversationButton } from "@/components/ConversationButton";
import { site, telHref } from "@/content/site";

/**
 * Referral route for professionals. It asks how referrals are handled rather than
 * publishing a referral form or criteria the practice has not confirmed.
 */
export function ReferralBlock() {
  return (
    <section className="referral-block section-pad" aria-labelledby="referral-title">
      <div className="referral-copy">
        <span className="eyebrow">Referrals</span>
        <h2 id="referral-title">
          Referring someone to <em>Equilinks?</em>
        </h2>
        <p>
          If you are a GP, school, employer or family member helping someone find support, contact
          the practice to ask how referrals are handled and what information would help. The team
          can also explain which pathway may be the right starting point.
        </p>
      </div>
      <div className="referral-actions">
        <ConversationButton
          mode="enquiry"
          className="button button-premium"
          ariaLabel="Ask the team about referrals"
        >
          Ask about referrals
        </ConversationButton>
        <a href={telHref(site.phones[0])} className="button button-outline">
          <Phone size={15} aria-hidden="true" /> Call {site.phones[0]}
        </a>
        <Link href="/corporate-eap" className="link-arrow">
          For organisations <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
