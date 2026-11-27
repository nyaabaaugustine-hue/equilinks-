export type NavLink = { label: string; href: string };
export type NavGroup = { label: string; links: NavLink[] };

/**
 * Desktop navigation. `/resources` is deliberately absent until reviewed articles exist:
 * a top-level item must not lead to an empty page. It stays in the footer.
 */
export const navLinks: NavLink[] = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Corporate EAP", href: "/corporate-eap" },
  { label: "Contact", href: "/contact" }
];

/** Mobile navigation is grouped so six destinations can be scanned in one pass. */
export const navGroups: NavGroup[] = [
  {
    label: "Services",
    links: [
      { label: "All services", href: "/services" },
      { label: "Corporate EAP", href: "/corporate-eap" }
    ]
  },
  {
    label: "The practice",
    links: [
      { label: "About Equilinks", href: "/about" },
      { label: "Questions & answers", href: "/faq" }
    ]
  },
  {
    label: "Get in touch",
    links: [{ label: "Contact", href: "/contact" }]
  }
];

export const legalLinks: NavLink[] = [
  { label: "FAQ", href: "/faq" },
  { label: "Accessibility", href: "/accessibility" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" }
];
