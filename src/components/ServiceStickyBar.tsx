import { Phone } from "lucide-react";
import { ConversationButton } from "@/components/ConversationButton";
import { site, telHref } from "@/content/site";
import type { Service } from "@/content/services";

/**
 * Desktop-only enquiry bar. Below 1025px the site-wide mobile action bar already
 * provides the same route, so this stays hidden rather than stacking on top of it.
 */
export function ServiceStickyBar({ service }: { service: Service }) {
  return (
    <aside
      className="service-sticky"
      aria-label={`Enquire about ${service.cardTitle}`}
    >
      <div className="service-sticky-inner">
        <p className="service-sticky-label">
          <span>Support pathway {service.n}</span>
          <strong>{service.cardTitle}</strong>
        </p>
        <div className="service-sticky-actions">
          <a href={telHref(site.phones[0])} className="service-sticky-call">
            <Phone size={15} aria-hidden="true" /> {site.phones[0]}
          </a>
          <ConversationButton
            service={service.bookingOption}
            className="button button-light"
            ariaLabel={`Start a conversation about ${service.title}`}
          >
            Start a conversation
          </ConversationButton>
        </div>
      </div>
    </aside>
  );
}
