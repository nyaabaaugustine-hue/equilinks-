export const site = {
  name: "Equilinks",
  legalName: "EQUILINKS Counselling and Psychological Services",
  description:
    "EQUILINKS is a duly registered practice in Ghana offering confidential, culturally responsive counselling and psychological assessments, with EAP services since 2011.",
  url: "https://equilinks.org",
  established: 2011,
  email: "info@equilinks.org",
  phones: ["+233 24 444 4594", "+233 27 329 7405"],
  whatsapp: "+233 54 198 8383",
  address: {
    line1: "No. 3 4th Link (Chapel Square)",
    locality: "Sakumono",
    region: "Greater Accra",
    postalCode: "GT-375-7186",
    country: "Ghana"
  },
  hours: [
    { days: "Monday–Friday", time: "9:00 AM – 5:00 PM" },
    { days: "Saturday & Sunday", time: "1:00 PM – 5:00 PM" }
  ],
  hoursSummary: "Monday–Friday 9 AM–5 PM · Saturday & Sunday 1 PM–5 PM",
  crisis: {
    heading: "If you need urgent help",
    line:
      "If you or someone else is in immediate danger, call 112 (Ghana emergency services) or go to the nearest emergency department.",
    note: "Equilinks is not an emergency or crisis response service."
  }
} as const;

export const address = site.address;

export const fullAddress = `${address.line1}, ${address.locality}, ${address.postalCode}, ${address.region}, ${address.country}`;

export const mapQuery = encodeURIComponent(fullAddress);

export const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;

export const mapEmbedUrl = `https://www.google.com/maps?q=${mapQuery}&output=embed`;

export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}
