import type { Metadata } from "next";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { CrisisNotice } from "@/components/CrisisNotice";
import { localeAlternates } from "@/lib/localeMetadata";
import { getTranslations } from "next-intl/server";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations("FaqPage");
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: localeAlternates("/faq", locale)
  };
}

export default async function FaqPage() {
  const t = await getTranslations("FaqPage");
  const navigation = await getTranslations("Navigation");
  const faqGroups = [
    {
      label: t("appointments"),
      items: [1, 2, 3].map((number) => ({ q: t(`q${number}`), a: t(`a${number}`) }))
    },
    {
      label: t("sessions"),
      items: [4, 5, 6].map((number) => ({ q: t(`q${number}`), a: t(`a${number}`) }))
    },
    { label: t("fees"), items: [{ q: t("q7"), a: t("a7") }] },
    { label: t("askingForSomeone"), items: [{ q: t("q8"), a: t("a8") }] }
  ];
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqGroups.flatMap((group) =>
      group.items.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a }
      }))
    )
  };

  return (
    <div className="faq-page">
      <Breadcrumbs items={[{ label: navigation("faq") }]} />
      <section className="page-hero page-hero--art page-hero--faq">
        <div className="page-hero-art" aria-hidden="true">
          <Image src="/images/faq-hero.jpg" alt="" fill sizes="(max-width: 860px) 100vw, (max-width: 1666px) 54vw, 900px" />
        </div>
        <span className="eyebrow">{t("eyebrow")}</span>
        <h1>{t.rich("title", { em: (chunks) => <em>{chunks}</em> })}</h1>
        <p>{t("intro")}</p>
      </section>

      <section className="section-pad">
        <div className="faq-list">
          {faqGroups.map((group) => (
            <div className="faq-group" key={group.label}>
              <h2>{group.label}</h2>
              {group.items.map((item) => (
                <details className="faq-item" key={item.q}>
                  <summary>
                    {item.q}
                    <ChevronDown size={18} aria-hidden="true" />
                  </summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          ))}
        </div>

        <CrisisNotice />

        <div className="center-action">
          <Link href="/contact" className="button button-primary">
            {t("askTeam")} <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <JsonLd data={faqJsonLd} />
    </div>
  );
}
