import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function ServiceCard({ number, title, description, href }: { number: string; title: string; description: string; href: string }) {
  return <Link href={href} className="service-card"><span className="service-number">{number}</span><div><h3>{title}</h3><p>{description}</p><span className="card-link">Explore service <ArrowUpRight size={15}/></span></div></Link>;
}
