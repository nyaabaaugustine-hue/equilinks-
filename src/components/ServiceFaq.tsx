export type FaqEntry = { q: string; a: string };

const shared: FaqEntry[] = [
  {
    q: "How do I start?",
    a: "Send a request through the enquiry form, call the practice or message on WhatsApp. The team follows up to discuss availability; a request does not confirm an appointment."
  },
  {
    q: "What does it cost?",
    a: "Fees are confirmed by the practice before an appointment is booked. Ask the team for current fees and payment options."
  },
  {
    q: "What if this is not the right pathway?",
    a: "Tell the team what is happening, in your own words. They can suggest a starting point, with no obligation to book."
  }
];

/**
 * The questions this section shows, in order. The service page turns this same
 * list into FAQPage structured data, so the markup cannot drift from the
 * answers a visitor can actually read.
 */
export function serviceFaqEntries(items: FaqEntry[], formats: string[]): FaqEntry[] {
  const formatAnswer =
    formats.length === 1
      ? `This pathway is offered in the following format: ${formats[0]}.`
      : `This pathway is offered in the following formats: ${formats.join("; ")}.`;

  return [...items, { q: "Is it in person or online?", a: formatAnswer }, ...shared];
}

/**
 * Native details/summary keeps this accordion working without JavaScript. The
 * first question is written per service; the rest are shared practice answers.
 */
export function ServiceFaq({ items, formats }: { items: FaqEntry[]; formats: string[] }) {
  return (
    <section className="service-faq section-pad" aria-labelledby="service-faq-title">
      <div className="service-faq-head">
        <span className="eyebrow">Questions</span>
        <h2 id="service-faq-title">
          About this <em>pathway.</em>
        </h2>
      </div>
      <div className="service-faq-list">
        {serviceFaqEntries(items, formats).map((item) => (
          <details className="service-faq-item" key={item.q}>
            <summary>{item.q}</summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
