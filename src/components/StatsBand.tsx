import Image from "next/image";
import { pathwayCountLabel } from "@/content/services";
import { getTranslations } from "next-intl/server";

export async function StatsBand() {
  const t = await getTranslations("StatsBand");
  const facts = [
    { value: "2011", label: t("fact1Label"), note: t("fact1Note") },
    { value: pathwayCountLabel, label: t("fact2Label"), note: t("fact2Note") },
    { value: "02", label: t("fact3Label"), note: t("fact3Note") },
    {
      value: "GPC",
      label: t("fact4Label"),
      note: t("fact4Note"),
      logo: "/images/gpc-logo.jpg"
    }
  ];

  return (
    <section className="stats-band" aria-label={t("ariaLabel")}>
      <div className="stats-band-inner">
        <span className="eyebrow eyebrow--light">
          <span className="eyebrow-dot" aria-hidden="true" /> {t("eyebrow")}
        </span>
        <dl className="stats-grid">
          {facts.map((fact) => (
            <div className="stat" key={fact.label}>
              <dt className="stat-note">{fact.note}</dt>
              {fact.logo ? (
                <dd className="stat-value stat-value--logo">
                  <Image
                    src={fact.logo}
                    alt=""
                    width={308}
                    height={111}
                    sizes="(max-width: 560px) 256px, 176px"
                  />
                </dd>
              ) : (
                <dd className="stat-value">{fact.value}</dd>
              )}
              <dd className="stat-label">{fact.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}