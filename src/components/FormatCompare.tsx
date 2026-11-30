const FORMAT_COPY: Record<string, { where: string; how: string }> = {
  "In-person at Sakumono": {
    where: "At the practice in Sakumono, Greater Accra.",
    how: "Agreed with the team when your appointment is confirmed."
  },
  "Online, discussed at enquiry": {
    where: "Remote, arranged with the team.",
    how: "Whether online sessions suit your situation is discussed at enquiry."
  },
  "On-site at your organisation": {
    where: "At your organisation's premises.",
    how: "Planned with the organisation before the programme begins."
  },
  "Clinic-based at Sakumono": {
    where: "At the practice in Sakumono, Greater Accra.",
    how: "Agreed with the organisation when the programme is set up."
  }
};

/**
 * Compares only the formats the service actually lists, so a service offered in
 * person alone never advertises an online option.
 */
export function FormatCompare({ formats }: { formats: string[] }) {
  if (formats.length === 0) return null;

  const single = formats.length === 1;

  return (
    <section className="format-compare section-pad" aria-labelledby="format-compare-title">
      <div className="format-compare-head">
        <span className="eyebrow">Session format</span>
        <h2 id="format-compare-title">
          How sessions can <em>happen.</em>
        </h2>
        <p>
          {single
            ? "This pathway is arranged in the format below."
            : "Both formats are available for this pathway; which one suits you is discussed at enquiry."}
        </p>
      </div>
      <div className="format-compare-grid">
        {formats.map((format) => {
          const copy = FORMAT_COPY[format] ?? {
            where: "Confirmed with the practice.",
            how: "Discussed at enquiry."
          };

          return (
            <article className="format-card" key={format}>
              <h3>{format}</h3>
              <dl>
                <div>
                  <dt>Where</dt>
                  <dd>{copy.where}</dd>
                </div>
                <div>
                  <dt>How it is arranged</dt>
                  <dd>{copy.how}</dd>
                </div>
              </dl>
            </article>
          );
        })}
      </div>
      <p className="format-compare-note">
        Session length and fees are confirmed with the practice before booking.
      </p>
    </section>
  );
}
