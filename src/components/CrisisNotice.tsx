import { getTranslations } from "next-intl/server";

/**
 * The numbers and disclaimer come from one place (site.crisis). `context` only adds
 * a service-specific lead sentence; it never replaces the verified emergency line.
 */
export async function CrisisNotice({
  className = "",
  context
}: {
  className?: string;
  context?: string;
}) {
  const t = await getTranslations("CrisisNotice");
  return (
    <aside className={`crisis-notice ${className}`.trim()} aria-label={t("urgentHelp")}>
      <div>
        <strong>{t("heading")}</strong>
        {context && <p className="crisis-context">{context}</p>}
        <p>
          {t("line")}{" "}
          <a href="tel:112">{t("call112")}</a>
        </p>
        <p>{t("note")}</p>
      </div>
    </aside>
  );
}
