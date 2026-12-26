export type FaqEntry = { q: string; a: string };

export type ServiceFaqCopy = {
  formatQuestion: string;
  formatSingle: string;
  formatMultiple: string;
  shared: FaqEntry[];
  faqTitle: string;
  heading: React.ReactNode;
};

/**
 * The questions this section shows, in order. The service page turns this same
 * list into FAQPage structured data, so the markup cannot drift from the
 * answers a visitor can actually read.
 */
export function serviceFaqEntries(
  items: FaqEntry[],
  formats: string[],
  copy: ServiceFaqCopy
): FaqEntry[] {
  const formatTemplate = formats.length === 1 ? copy.formatSingle : copy.formatMultiple;
  const formatAnswer = formatTemplate.replace("{formats}", formats.join("; "));

  return [...items, { q: copy.formatQuestion, a: formatAnswer }, ...copy.shared];
}

/**
 * Native details/summary keeps this accordion working without JavaScript. The
 * first question is written per service; the rest are shared practice answers.
 */
export function ServiceFaq({
  items,
  formats,
  copy
}: {
  items: FaqEntry[];
  formats: string[];
  copy: ServiceFaqCopy;
}) {
  return (
    <section className="service-faq section-pad" aria-labelledby="service-faq-title">
      <div className="service-faq-head">
        <span className="eyebrow">{copy.faqTitle}</span>
        <h2 id="service-faq-title">{copy.heading}</h2>
      </div>
      <div className="service-faq-list">
        {serviceFaqEntries(items, formats, copy).map((item) => (
          <details className="service-faq-item" key={item.q}>
            <summary>{item.q}</summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
