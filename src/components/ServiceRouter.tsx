import { ArrowRight } from "lucide-react";
import { ConversationButton } from "@/components/ConversationButton";
import { getTranslations } from "next-intl/server";

export async function ServiceRouter() {
  const t = await getTranslations("ServiceRouter");
  return (
    <aside className="service-router" aria-label={t("ariaLabel")}>
      <div className="service-router-copy">
        <span className="eyebrow">{t("eyebrow")}</span>
        <p>{t("body")}</p>
      </div>
      <ConversationButton
        mode="enquiry"
        className="button button-outline"
        ariaLabel={t("buttonAria")}
      >
        {t("button")} <ArrowRight size={15} aria-hidden="true" />
      </ConversationButton>
    </aside>
  );
}