import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/content/services";

/**
 * Numbered index of support pathways. Each row is one link; the image preview is
 * decorative and only appears on hover-capable pointers.
 */
export function ServiceIndex({ services }: { services: Service[] }) {
  return (
    <ol className="index-list">
      {services.map((service) => (
        <li key={service.id}>
          <Link href={`/services/${service.id}`} className="index-row">
            <span className="index-no" aria-hidden="true">{service.n}</span>
            <span className="index-main">
              <span className="index-title">{service.cardTitle}</span>
              <span className="index-desc">{service.cardDescription}</span>
            </span>
            <span className="index-who">{service.who}</span>
            <span className="index-arrow" aria-hidden="true">
              <ArrowUpRight size={18} />
            </span>
            <span className="index-preview" aria-hidden="true">
              <Image src={service.image} alt="" fill sizes="158px" />
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
