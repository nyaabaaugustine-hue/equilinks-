export function SectionTitle({
  eyebrow,
  title,
  text,
  centered = false,
  index,
  action
}: {
  eyebrow: string;
  title: React.ReactNode;
  text?: string;
  centered?: boolean;
  index?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className={`section-title ${centered ? "centered" : ""}`}>
      <div className="section-title-top">
        {index && <span className="section-index" aria-hidden="true">{index}</span>}
        <span className="eyebrow">{eyebrow}</span>
        {action && <div className="section-title-action">{action}</div>}
      </div>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}
