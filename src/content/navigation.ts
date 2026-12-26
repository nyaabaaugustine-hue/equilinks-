export type NavLink = { label: string; href: string };
export type ServiceMenuLink = NavLink & { translationKey: string };
export type NavGroup = { label: string; links: NavLink[] };

/**
 * Desktop navigation. `/resources` is deliberately absent until reviewed articles exist:
 * a top-level item must not lead to an empty page. It stays in the footer.
 */
export const navLinks: NavLink[] = [
  { label: "about", href: "/about" },
  { label: "services", href: "/services" },
  { label: "corporate", href: "/corporate-eap" },
  { label: "contact", href: "/contact" }
];

/** Short labels for the desktop services panel; full titles live on the pages. */
export const serviceMenu: ServiceMenuLink[] = [
  { label: "Individual counselling", translationKey: "serviceIndividual", href: "/services/individual" },
  { label: "Couples & family support", translationKey: "serviceFamily", href: "/services/family" },
  { label: "Child & adolescent services", translationKey: "serviceChildren", href: "/services/children" },
  { label: "Psychological assessments", translationKey: "serviceAssessment", href: "/services/assessments" },
  { label: "Group support", translationKey: "serviceGroups", href: "/services/groups" },
  { label: "Workplace wellbeing & EAP", translationKey: "serviceWorkplace", href: "/services/workplace" }
];

/** Mobile navigation is grouped so six destinations can be scanned in one pass. */
export const navGroups: NavGroup[] = [
  {
    label: "services",
    links: [
      { label: "services", href: "/services" },
      { label: "corporate", href: "/corporate-eap" }
    ]
  },
  {
    label: "practice",
    links: [
      { label: "about", href: "/about" },
      { label: "faq", href: "/faq" }
    ]
  },
  {
    label: "getInTouch",
    links: [{ label: "contact", href: "/contact" }]
  }
];

export const legalLinks: NavLink[] = [
  { label: "faq", href: "/faq" },
  { label: "accessibility", href: "/accessibility" },
  { label: "privacy", href: "/privacy" },
  { label: "terms", href: "/terms" }
];
