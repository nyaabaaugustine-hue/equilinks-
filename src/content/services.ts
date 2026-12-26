export type Service = {
  id: string;
  n: string;
  title: string;
  desc: string;
  who: string;
  image: string;
  alt: string;
  cardTitle: string;
  cardDescription: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  includes: string[];
  formats: string[];
  bookingOption: string;
  /** One grounded sentence about the start of the work, drawn from this service's own copy. */
  firstSessionNote: string;
  /** Service-specific crisis framing; the numbers themselves come from site.crisis. */
  crisisLead: string;
  /** Only set where the service copy supports the mapping; the block hides otherwise. */
  concerns?: string[];
  /** One service-specific question; shared questions are appended in ServiceFaq. */
  faq: { q: string; a: string }[];
  related: string[];
  secondaryLink?: { label: string; href: string };
};

export const services: Service[] = [
  {
    id: "individual",
    n: "01",
    title: "Individual Counselling & Psychotherapy",
    desc: "A supportive setting to explore emotional wellbeing, life changes, anxiety, low mood, stress, grief and other personal concerns.",
    who: "Adults and individuals seeking professional support.",
    image: "/images/individual.jpg?v=20261226",
    alt: "A counsellor speaking with a client during an individual session",
    cardTitle: "Individual Counselling",
    cardDescription: "A confidential, supportive space to explore personal challenges, emotions and life transitions.",
    metaTitle: "Individual Counselling & Psychotherapy",
    metaDescription:
      "Confidential individual counselling and psychotherapy in Sakumono, Accra, for anxiety, low mood, stress, grief, life changes and personal concerns.",
    intro:
      "Individual counselling offers a private, unhurried space to talk about what is on your mind. Whether something specific has brought you in, or you would simply like to understand yourself better, the work begins with listening and moves at a pace that suits you.",
    includes: [
      "Emotional wellbeing and self-understanding",
      "Life changes and transitions",
      "Anxiety, low mood and stress",
      "Grief and loss",
      "Personal concerns you would like to explore"
    ],
    formats: ["In-person at Sakumono", "Online, discussed at enquiry"],
    bookingOption: "Individual counselling",
    firstSessionNote:
      "Sessions begin with listening and move at a pace that suits you, whether something specific has brought you in or you would simply like to understand yourself better.",
    crisisLead:
      "If things feel unsafe before an appointment, please do not wait for the practice to reply.",
    concerns: [
      "Anxiety and depression",
      "Stress and lifestyle management",
      "Mental health problems",
      "Disturbing life issues"
    ],
    faq: [
      {
        q: "Do I need a reason to come?",
        a: "No. Whether something specific has brought you in, or you would simply like to understand yourself better, the work begins with listening."
      }
    ],
    related: ["family", "children"]
  },
  {
    id: "family",
    n: "02",
    title: "Couples & Family Support",
    desc: "Support for relationship concerns, communication, family dynamics, parenting and navigating difficult transitions together.",
    who: "Couples, parents and families.",
    image: "/images/family.jpg?v=20261226",
    alt: "A counsellor facilitating a conversation with a couple",
    cardTitle: "Couples & Family Support",
    cardDescription: "Support for relationships, communication, family dynamics and shared challenges.",
    metaTitle: "Couples & Family Support",
    metaDescription:
      "Couples and family counselling in Accra for relationship concerns, communication, family dynamics, parenting and difficult transitions.",
    intro:
      "Relationship and family work gives the people involved a structured space to be heard, to understand patterns of communication and to decide together what needs to change. Sessions may involve a couple, part of a family or the wider family, depending on what the team agrees with you.",
    includes: [
      "Relationship concerns",
      "Communication",
      "Family dynamics",
      "Parenting",
      "Navigating difficult transitions together"
    ],
    formats: ["In-person at Sakumono", "Online, discussed at enquiry"],
    bookingOption: "Couples or family support",
    firstSessionNote:
      "Sessions may involve a couple, part of a family or the wider family, depending on what the team agrees with you.",
    crisisLead:
      "If anyone in your household is at immediate risk, please act now rather than waiting for an appointment.",
    concerns: ["Relationship issues", "Parenting issues"],
    faq: [
      {
        q: "Who comes to the sessions?",
        a: "Sessions may involve a couple, part of a family or the wider family, depending on what the team agrees with you."
      }
    ],
    related: ["individual", "children"]
  },
  {
    id: "children",
    n: "03",
    title: "Child & Adolescent Services",
    desc: "Developmentally appropriate support and assessment pathways for children and young people, with family involvement where appropriate.",
    who: "Children, adolescents, parents and guardians.",
    image: "/images/children.jpg?v=20261226",
    alt: "A counsellor offering support to an adolescent outdoors",
    cardTitle: "Child & Adolescent Support",
    cardDescription: "Age-appropriate psychological support for children, adolescents and their families.",
    metaTitle: "Child & Adolescent Services",
    metaDescription:
      "Child and adolescent counselling and assessment pathways in Accra, with family involvement where appropriate.",
    intro:
      "Support for children and young people is shaped around their age, development and circumstances. Parents or guardians are involved as appropriate, and the team explains what will happen before anything is arranged.",
    includes: [
      "Developmentally appropriate support",
      "Assessment pathways for children and young people",
      "Family involvement where appropriate"
    ],
    formats: ["In-person at Sakumono"],
    bookingOption: "Child or adolescent services",
    firstSessionNote:
      "Parents or guardians are involved as appropriate, and the team explains what will happen before anything is arranged.",
    crisisLead:
      "If a child or young person is at immediate risk, please act now rather than waiting for an appointment.",
    concerns: ["Parenting issues"],
    faq: [
      {
        q: "Are parents or guardians involved?",
        a: "Parents or guardians are involved as appropriate, and the team explains what will happen before anything is arranged."
      }
    ],
    related: ["assessments", "family"]
  },
  {
    id: "assessments",
    n: "04",
    title: "Psychological & Developmental Assessments",
    desc: "Assessment enquiries relating to learning, attention, development and psychological functioning. The appropriate assessment is determined following a professional consultation.",
    who: "Children, adolescents and adults, depending on the assessment.",
    image: "/images/assessments.jpg?v=20261226",
    alt: "A person completing a visual reasoning assessment with a pen",
    cardTitle: "Psychological Assessments",
    cardDescription: "Assessment services to better understand learning, development and psychological needs.",
    metaTitle: "Psychological & Developmental Assessments",
    metaDescription:
      "Psychological and developmental assessment enquiries in Accra for learning, attention, development and psychological functioning.",
    intro:
      "An assessment is a structured way to understand how someone is functioning and what may be helpful next. The right assessment depends on the question being asked, so every assessment enquiry begins with a professional consultation rather than a fixed package.",
    includes: [
      "Learning",
      "Attention",
      "Development",
      "Psychological functioning",
      "A recommendation following a professional consultation"
    ],
    formats: ["In-person at Sakumono"],
    bookingOption: "Psychological assessment",
    firstSessionNote:
      "Every assessment enquiry begins with a professional consultation rather than a fixed package, because the right assessment depends on the question being asked.",
    crisisLead:
      "An assessment is not an emergency service. If someone is at immediate risk, please act now rather than waiting for an appointment.",
    faq: [
      {
        q: "How is the right assessment chosen?",
        a: "The appropriate assessment is determined following a professional consultation, because the right assessment depends on the question being asked."
      }
    ],
    related: ["children", "individual"]
  },
  {
    id: "groups",
    n: "05",
    title: "Group Support",
    desc: "Facilitated group-based support may provide opportunities to learn, connect and develop shared coping strategies.",
    who: "Groups formed around an appropriate area of need.",
    image: "/images/groups.jpg?v=20261226",
    alt: "Participants seated together in a facilitated group session",
    cardTitle: "Group Support",
    cardDescription: "Facilitated group sessions, formed around an appropriate area of need.",
    metaTitle: "Facilitated Group Support",
    metaDescription:
      "Facilitated group support in Accra, formed around an appropriate area of need, with opportunities to learn, connect and share coping strategies.",
    intro:
      "Group support brings people together with a facilitator to learn, connect and develop shared coping strategies. Groups are formed around an appropriate area of need, so ask the team what is currently being planned.",
    includes: [
      "Facilitated sessions",
      "Opportunities to learn from others",
      "Connection with people facing similar concerns",
      "Shared coping strategies"
    ],
    formats: ["In-person at Sakumono"],
    bookingOption: "Group support",
    firstSessionNote:
      "Groups are formed around an appropriate area of need. Ask the team what is currently being planned.",
    crisisLead:
      "Group support is not an emergency service. If you are at immediate risk, please act now rather than waiting for a session.",
    faq: [
      {
        q: "When do groups run?",
        a: "Groups are formed around an appropriate area of need. Ask the team what is currently being planned."
      }
    ],
    related: ["individual"]
  },
  {
    id: "workplace",
    n: "06",
    title: "Workplace Wellbeing & EAP",
    desc: "Counselling, psychometric assessment and workplace interventions for employee wellbeing and organisational effectiveness, delivered on-site and clinic-based.",
    who: "Businesses, schools, NGOs and institutions.",
    image: "/images/workplace-eap.jpg",
    alt: "A person in a suit sitting cross-legged on an office desk, meditating with their eyes closed",
    cardTitle: "Workplace Wellbeing",
    cardDescription: "Employee assistance programmes, counselling and workplace interventions for organisations.",
    metaTitle: "Workplace Wellbeing & EAP",
    metaDescription:
      "Employee assistance programmes, workplace counselling and psychometric assessment for organisations in Ghana, delivered since 2011.",
    intro:
      "An employee assistance programme gives staff a confidential route to support and gives the organisation a more intentional approach to wellbeing. Equilinks has provided EAP services since 2011, with delivery on-site or clinic-based. Individual employee information is never shared with employers.",
    includes: [
      "Employee assistance programmes",
      "Counselling for staff and leadership",
      "Psychometric assessment",
      "Workplace mental-health training",
      "On-site and clinic-based delivery"
    ],
    formats: ["On-site at your organisation", "Clinic-based at Sakumono"],
    bookingOption: "Corporate or institutional enquiry",
    firstSessionNote:
      "Individual employee information is never shared with employers.",
    crisisLead:
      "Equilinks does not provide an emergency response at an organisation's premises. If an employee is at immediate risk, call 112 or go to the nearest emergency department.",
    faq: [
      {
        q: "Is employee information shared with the employer?",
        a: "No. Individual employee information is never shared with employers."
      },
      {
        q: "How is delivery arranged?",
        a: "Delivery is on-site at your organisation or clinic-based at Sakumono, planned with the organisation before the programme begins."
      }
    ],
    related: [],
    secondaryLink: { label: "Explore corporate EAP", href: "/corporate-eap" }
  }
];

export const homepageServices = services.slice(0, 4);

/** Two-digit count of the pathways above, for the hero badge and the fact rail. */
export const pathwayCountLabel = String(services.length).padStart(2, "0");

export const bookingServices = [
  "Individual counselling",
  "Couples or family support",
  "Child or adolescent services",
  "Psychological assessment",
  "Group support",
  "Corporate or institutional enquiry",
  "Not sure yet"
] as const;

export const concerns = [
  "Anxiety and depression",
  "Trauma, abuse and PTSD",
  "Relationship issues",
  "Substance abuse",
  "Parenting issues",
  "Stress and lifestyle management",
  "Mental health problems",
  "Mental, emotional and behavioural disorders",
  "Disturbing life issues"
];

export function getService(id: string): Service | undefined {
  return services.find((service) => service.id === id);
}
