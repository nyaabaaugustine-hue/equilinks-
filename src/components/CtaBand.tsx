import Image from "next/image";

/**
 * Closing invitation used at the foot of interior pages. Actions are passed in so
 * each page keeps its own conversation intent. An optional photo fills the right
 * of the band and dissolves into the dark ground; an optional artwork is mounted
 * as a print instead, so an illustration with its own white ground stays legible.
 */
export function CtaBand({
  eyebrow,
  title,
  text,
  photo,
  artwork,
  children
}: {
  eyebrow: string;
  title: React.ReactNode;
  text: string;
  photo?: string;
  artwork?: string;
  children: React.ReactNode;
}) {
  return (
    <section className={`cta-band${photo ? " cta-band--photo" : ""}${artwork ? " cta-band--art" : ""}`}>
      {photo ? (
        <div className="cta-band-photo" aria-hidden="true">
          <Image src={photo} alt="" fill sizes="(max-width: 860px) 100vw, (max-width: 1629px) 54vw, 880px" />
        </div>
      ) : null}
      <div className="cta-band-glow" aria-hidden="true" />
      <div className="cta-band-inner">
        <div className="cta-band-copy">
          <span className="eyebrow eyebrow--light">
            <span className="eyebrow-dot" aria-hidden="true" /> {eyebrow}
          </span>
          <h2>{title}</h2>
          <p>{text}</p>
          <div className="cta-band-actions">{children}</div>
        </div>
        {artwork ? (
          <figure className="cta-band-art">
            <Image
              src={artwork}
              alt=""
              width={740}
              height={740}
              sizes="(max-width: 900px) 70vw, 300px"
            />
          </figure>
        ) : null}
      </div>
    </section>
  );
}
