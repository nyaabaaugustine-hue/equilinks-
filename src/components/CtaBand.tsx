/**
 * Closing invitation used at the foot of interior pages. Actions are passed in so
 * each page keeps its own conversation intent. An optional photo fills the right
 * of the band and dissolves into the dark ground.
 */
export function CtaBand({
  eyebrow,
  title,
  text,
  photo,
  children
}: {
  eyebrow: string;
  title: React.ReactNode;
  text: string;
  photo?: string;
  children: React.ReactNode;
}) {
  return (
    <section className={photo ? "cta-band cta-band--photo" : "cta-band"}>
      {photo ? (
        <div
          className="cta-band-photo"
          style={{ backgroundImage: `url("${photo}")` }}
          aria-hidden="true"
        />
      ) : null}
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
