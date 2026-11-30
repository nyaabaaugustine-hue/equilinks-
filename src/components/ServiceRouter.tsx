import { ArrowRight } from "lucide-react";
import { ConversationButton } from "@/components/ConversationButton";

/**
 * Routing block shown before a reader picks a pathway. It gives the enquiry route
 * prominence without claiming to know which service suits them.
 */
export function ServiceRouter() {
  return (
    <aside className="service-router" aria-label="Not sure where to start?">
      <div className="service-router-copy">
        <span className="eyebrow">Not sure where to start?</span>
        <p>
          Tell the team what is happening, in your own words. They can suggest a starting point,
          with no obligation to book.
        </p>
      </div>
      <ConversationButton
        mode="enquiry"
        className="button button-outline"
        ariaLabel="Ask the team which service fits"
      >
        Ask the team <ArrowRight size={15} aria-hidden="true" />
      </ConversationButton>
    </aside>
  );
}
