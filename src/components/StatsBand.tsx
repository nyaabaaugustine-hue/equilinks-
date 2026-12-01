import Image from "next/image";
import { pathwayCountLabel } from "@/content/services";

type Fact = {
  label: string;
  note: string;
  /** Short value shown large, unless the fact carries a mark instead. */
  value?: string;
  logo?: string;
};

const facts: Fact[] = [
  { value: "2011", label: "Practice established", note: "Serving Accra since" },
  { value: pathwayCountLabel, label: "Support pathways", note: "Individual to organisational" },
  { value: "02", label: "Ways to meet", note: "In person or online" },
  {
    value: "GPC",
    label: "Ghana Psychology Council",
    note: "Licensed to practise",
    logo: "/images/gpc-logo.jpg"
  }
];

/** Dark fact rail. Every value restates something published elsewhere on the site. */
export function StatsBand() {
  return (
    <section className="stats-band" aria-label="The practice at a glance">
      <div className="stats-band-inner">
        <span className="eyebrow eyebrow--light">
          <span className="eyebrow-dot" aria-hidden="true" /> At a glance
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
