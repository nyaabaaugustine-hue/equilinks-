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
    image: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=1200&q=85",
    alt: "A calm treatment room filled with soft natural daylight",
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
    related: ["family", "children"]
  },
  {
    id: "family",
    n: "02",
    title: "Couples & Family Support",
    desc: "Support for relationship concerns, communication, family dynamics, parenting and navigating difficult transitions together.",
    who: "Couples, parents and families.",
    image: "https://images.pexels.com/photos/36729384/pexels-photo-36729384.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "A therapist and client in conversation in a modern counselling office",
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
    related: ["individual", "children"]
  },
  {
    id: "children",
    n: "03",
    title: "Child & Adolescent Services",
    desc: "Developmentally appropriate support and assessment pathways for children and young people, with family involvement where appropriate.",
    who: "Children, adolescents, parents and guardians.",
    image: "https://images.pexels.com/photos/8653986/pexels-photo-8653986.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "A psychologist talking with two children in a bright office",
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
    related: ["assessments", "family"]
  },
  {
    id: "assessments",
    n: "04",
    title: "Psychological & Developmental Assessments",
    desc: "Assessment enquiries relating to learning, attention, development and psychological functioning. The appropriate assessment is determined following a professional consultation.",
    who: "Children, adolescents and adults, depending on the assessment.",
    image: "https://images.unsplash.com/photo-1759296844873-e0c694c24284?auto=format&fit=crop&w=1200&q=85",
    alt: "An open notebook and pen on a wooden desk in natural light",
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
    related: ["children", "individual"]
  },
  {
    id: "groups",
    n: "05",
    title: "Group Support",
    desc: "Facilitated group-based support may provide opportunities to learn, connect and develop shared coping strategies.",
    who: "Groups formed around an appropriate area of need.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
    alt: "A quiet, light-filled room arranged for conversation",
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
    related: ["individual"]
  },
  {
    id: "workplace",
    n: "06",
    title: "Workplace Wellbeing & EAP",
    desc: "Counselling, psychometric assessment and workplace interventions for employee wellbeing and organisational effectiveness, delivered on-site and clinic-based.",
    who: "Businesses, schools, NGOs and institutions.",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85",
    alt: "A calm, modern workplace interior with natural light",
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
    related: [],
    secondaryLink: { label: "Explore corporate EAP", href: "/corporate-eap" }
  }
];

export const homepageServices = services.slice(0, 4);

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
