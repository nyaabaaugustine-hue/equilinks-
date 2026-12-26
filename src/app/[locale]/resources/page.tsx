import type { Metadata } from "next";
import { Link } from "@/i18n/navigation";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { localeAlternates } from "@/lib/localeMetadata";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: "Wellbeing Resources",
    description:
      "Accessible information about mental health, relationships, parenting and workplace wellbeing from Equilinks.",
    alternates: localeAlternates("/resources", locale),
    // Nothing is published here yet. Keep it out of the index and out of the
    // sitemap until reviewed articles exist.
    robots: { index: false, follow: true }
  };
}

const topics = [
  "Mental health awareness",
  "Anxiety, stress and low mood",
  "Relationships and family",
  "Parenting and child development",
  "Workplace wellbeing",
  "Emotional wellbeing"
];

export default function ResourcesPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Resources" }]} />

      <section className="page-hero">
        <span className="eyebrow">The resource centre</span>
        <h1>Knowledge can be a <em>starting point.</em></h1>
        <p>Thoughtful, accessible information to support conversations about mental health, relationships and everyday wellbeing.</p>
      </section>

      <section className="resources-page section-pad">
        <div>
          <span className="eyebrow">Topics planned</span>
          <ul className="topic-list">
            {topics.map((topic) => (
              <li className="topic-item" key={topic}>{topic}</li>
            ))}
          </ul>
        </div>
        <div className="resource-placeholder">
          <span className="resource-status">Editorial in preparation</span>
          <h2>Nothing is published here yet.</h2>
          <p>
            Articles and practical guides are being prepared by the Equilinks editorial team. Every piece is reviewed
            by an appropriately qualified professional before it is published here. In the meantime, you are welcome
            to contact the practice directly.
          </p>
          <p>
            Nothing published here is a substitute for individual assessment or care. If you need urgent help, call
            112 or go to the nearest emergency department.
          </p>
          <Link href="/contact" className="text-link">Suggest a topic <ArrowUpRight size={16} aria-hidden="true"/></Link>
        </div>
      </section>
    </>
  );
}
