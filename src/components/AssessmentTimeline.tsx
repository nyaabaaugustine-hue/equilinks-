const stages = [
  {
    n: "01",
    title: "Enquiry",
    text: "Send a request describing what you would like to understand. No clinical detail is needed at this stage."
  },
  {
    n: "02",
    title: "Professional consultation",
    text: "The team discusses the question being asked, because the right assessment depends on it."
  },
  {
    n: "03",
    title: "Recommendation",
    text: "The appropriate assessment is determined following the consultation, rather than as a fixed package."
  },
  {
    n: "04",
    title: "Booking",
    text: "Fees and session length are confirmed with you before an appointment is booked."
  }
];

/** Only rendered on the assessment pathway, where the stage order is published. */
export function AssessmentTimeline() {
  return (
    <section className="assessment-stage section-pad" aria-labelledby="assessment-stage-title">
      <div className="assessment-stage-head">
        <span className="eyebrow">Assessment process</span>
        <h2 id="assessment-stage-title">
          How an enquiry <em>moves forward.</em>
        </h2>
        <p>
          An assessment is a structured way to understand how someone is functioning and what may
          be helpful next. The stages below are how that begins.
        </p>
      </div>
      <ol className="stage-list">
        {stages.map((stage) => (
          <li key={stage.n}>
            <span aria-hidden="true">{stage.n}</span>
            <h3>{stage.title}</h3>
            <p>{stage.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
