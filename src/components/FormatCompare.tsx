import { getTranslations } from "next-intl/server";

const FORMAT_KEYS: Record<string, { label: string; where: string; how: string }> = {
  "In-person at Sakumono": {
    label: "inPerson",
    where: "inPersonWhere",
    how: "inPersonHow"
  },
  "Online, discussed at enquiry": {
    label: "onlineAtEnquiry",
    where: "onlineWhere",
    how: "onlineHow"
  },
  "On-site at your organisation": {
    label: "onSite",
    where: "onSiteWhere",
    how: "onSiteHow"
  },
  "Clinic-based at Sakumono": {
    label: "clinic",
    where: "clinicWhere",
    how: "clinicHow"
  }
};

/**
 * Compares only the formats the service actually lists, so a service offered in
 * person alone never advertises an online option.
 */
export async function FormatCompare({ formats }: { formats: string[] }) {
  if (formats.length === 0) return null;

  const t = await getTranslations("ServiceDetails");
  const single = formats.length === 1;

  return (
    <section className="format-compare section-pad" aria-labelledby="format-compare-title">
      <div className="format-compare-head">
        <span className="eyebrow">{t("sessionFormat")}</span>
        <h2 id="format-compare-title">{t.rich("formatHeading", { em: (chunks) => <em>{chunks}</em> })}</h2>
        <p>{single ? t("formatSingleIntro") : t("formatMultipleIntro")}</p>
      </div>
      <div className="format-compare-grid">
        {formats.map((format) => {
          const keys = FORMAT_KEYS[format];
          const copy = keys
            ? { where: t(keys.where), how: t(keys.how) }
            : { where: t("confirmedBeforeBooking"), how: t("formatSingleIntro") };
          const label = keys ? t(keys.label) : format;

          return (
            <article className="format-card" key={format}>
              <h3>{label}</h3>
              <dl>
                <div>
                  <dt>{t("where")}</dt>
                  <dd>{copy.where}</dd>
                </div>
                <div>
                  <dt>{t("arrangement")}</dt>
                  <dd>{copy.how}</dd>
                </div>
              </dl>
            </article>
          );
        })}
      </div>
      <p className="format-compare-note">
        {t("sessionFeeNote")}
      </p>
    </section>
  );
}
