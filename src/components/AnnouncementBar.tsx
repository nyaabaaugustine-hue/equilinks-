import { Link } from "@/i18n/navigation";
import { Clock, MapPin, Phone } from "lucide-react";
import { site, telHref } from "@/content/site";
import { getTranslations } from "next-intl/server";

/**
 * Slim utility bar above the header. Carries the three facts a caller looks for
 * first (where, when, how to reach) without competing with the primary navigation.
 */
export async function AnnouncementBar() {
  const t = await getTranslations("AnnouncementBar");
  const common = await getTranslations("Common");
  return (
    <div className="topbar">
      <div className="topbar-shell">
        <p className="topbar-item">
          <MapPin size={13} aria-hidden="true" />
          <span>{t("location")}</span>
        </p>
        <p className="topbar-item topbar-hours">
          <Clock size={13} aria-hidden="true" />
          <span>{common("openingHours")}</span>
        </p>
        <div className="topbar-actions">
          <a href={telHref(site.phones[0])} className="topbar-item">
            <Phone size={13} aria-hidden="true" />
            <span>{site.phones[0]}</span>
          </a>
          <Link href="/book" className="topbar-link">
            {t("appointmentRequests")}
          </Link>
        </div>
      </div>
    </div>
  );
}
