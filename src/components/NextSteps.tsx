const steps = [
  {
    n: "01",
    title: "Send a request",
    text: "Share the contact details needed to arrange an appointment."
  },
  {
    n: "02",
    title: "The team gets in touch",
    text: "We contact you during opening hours to discuss availability and answer questions."
  },
  {
    n: "03",
    title: "Meet your practitioner",
    text: "Your appointment is confirmed only once the practice has agreed it with you."
  }
];

export function NextSteps() {
  return (
    <ol className="next-steps">
      {steps.map((step) => (
        <li key={step.n}>
          <span>{step.n}</span>
          <h3>{step.title}</h3>
          <p>{step.text}</p>
        </li>
      ))}
    </ol>
  );
}
