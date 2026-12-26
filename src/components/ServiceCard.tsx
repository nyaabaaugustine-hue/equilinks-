import { Link } from "@/i18n/navigation";
import { ArrowUpRight } from "lucide-react";

export function ServiceCard({
  number,
  title,
  description,
  href
}: {
  number: string;
  title: string;
  description: string;
  href: string;
}) {
  return (
    <Link href={href} className="service-card">
      <span className="service-card-head">
        <span className="service-number" aria-hidden="true">{number}</span>
        <h3>{title}</h3>
      </span>
      <p>{description}</p>
      <span className="card-link">
        Explore service <ArrowUpRight size={15} aria-hidden="true" />
      </span>
    </Link>
  );
}
