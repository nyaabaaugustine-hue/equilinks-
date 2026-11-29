const steps = [
  {
    n: "01",
    title: "Send an enquiry",
    body: "Tell us what kind of support you are looking for. A short note is enough; no clinical detail is needed."
  },
  {
    n: "02",
    title: "Talk it through",
    body: "The team responds to discuss what you need and whether the practice is the right fit for it."
  },
  {
    n: "03",
    title: "Arrange a first meeting",
    body: "You agree a time and format, and the practical details are confirmed before anything is booked."
  },
  {
    n: "04",
    title: "Continue at your pace",
    body: "Support carries on in a way that suits you, with the plan reviewed together as things change."
  }
];

/** How an enquiry becomes an appointment, written as process rather than promise. */
export function ProcessSteps() {
  return (
    <section className="process section-pad" id="process">
      <div className="process-head">
        <span className="eyebrow">What happens next</span>
        <h2>
          A clear path from <em>first contact.</em>
        </h2>
        <p>
          Reaching out is often the hardest part. Here is what follows, so there are no
          surprises between an enquiry and a first conversation.
        </p>
      </div>
      <ol className="process-list">
        {steps.map((step) => (
          <li className="process-step" key={step.n}>
            <span className="process-n" aria-hidden="true">{step.n}</span>
            <h3>{step.title}</h3>
            <p>{step.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
