export function SectionTitle({ eyebrow, title, text, centered = false }: { eyebrow: string; title: React.ReactNode; text?: string; centered?: boolean }) {
  return <div className={`section-title ${centered ? "centered" : ""}`}><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}
