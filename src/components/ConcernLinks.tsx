import { Link } from "@/i18n/navigation";
import { ArrowRight } from "lucide-react";
import { ConversationButton } from "@/components/ConversationButton";

/**
 * Concerns a pathway can include, mapped per service in content/services.ts. Each
 * chip links to the full concern list on the services index; services whose copy
 * does not support a mapping render nothing here.
 */
export function ConcernLinks({ concerns }: { concerns: string[] }) {
  if (concerns.length === 0) return null;

  return (
    <section className="concern-links section-pad" aria-labelledby="concern-links-title">
      <span className="eyebrow">Concerns people bring</span>
      <h2 id="concern-links-title">
        Some of what this pathway can <em>include.</em>
      </h2>
      <ul className="concern-links-list">
        {concerns.map((concern) => (
          <li key={concern}>
            <Link href="/services#concerns">
              {concern}
              <ArrowRight size={13} aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
      <p className="concern-links-note">
        This is a guide, not a diagnosis. If your concern is not listed it can still be
        discussed:{" "}
        <ConversationButton
          className="inline-button"
          mode="enquiry"
          ariaLabel="Ask the team whether this service fits"
        >
          ask the team
        </ConversationButton>
        .
      </p>
    </section>
  );
}
