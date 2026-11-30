const steps = [
  {
    n: "01",
    title: "Before you come",
    text: "Send a request through the enquiry form, call the practice or message on WhatsApp. The team replies during opening hours to discuss availability; a request does not confirm an appointment."
  },
  {
    n: "02",
    title: "At the start",
    text: "The first meeting is a chance to say what brings you, in your own words. You do not need to have it all worked out beforehand."
  },
  {
    n: "03",
    title: "What follows",
    text: "The team explains how the work would proceed and what happens next. Session length and fees are confirmed with you before anything is booked."
  }
];

/**
 * Shape of a first contact. The service-specific line comes from the service copy,
 * so nothing here states a clinical fact the practice has not published.
 */
export function FirstSession({ note }: { note: string }) {
  return (
    <section className="first-session section-pad" aria-labelledby="first-session-title">
      <div className="first-session-head">
        <span className="eyebrow">Your first session</span>
        <h2 id="first-session-title">
          What to expect, <em>before you arrive.</em>
        </h2>
        <p className="first-session-note">{note}</p>
      </div>
      <ol className="first-session-steps">
        {steps.map((step) => (
          <li key={step.n}>
            <span aria-hidden="true">{step.n}</span>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
