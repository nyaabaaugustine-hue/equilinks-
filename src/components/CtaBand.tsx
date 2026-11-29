/**
 * Closing invitation used at the foot of interior pages. Actions are passed in so
 * each page keeps its own conversation intent.
 */
export function CtaBand({
  eyebrow,
  title,
  text,
  children
}: {
  eyebrow: string;
  title: React.ReactNode;
  text: string;
  children: React.ReactNode;
}) {
  return (
    <section className="cta-band">
      <div className="cta-band-glow" aria-hidden="true" />
      <div className="cta-band-inner">
        <span className="eyebrow eyebrow--light">
          <span className="eyebrow-dot" aria-hidden="true" /> {eyebrow}
        </span>
        <h2>{title}</h2>
        <p>{text}</p>
        <div className="cta-band-actions">{children}</div>
      </div>
    </section>
  );
}
