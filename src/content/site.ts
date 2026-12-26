export const site = {
  name: "Equilinks",
  legalName: "EQUILINKS Counselling and Psychological Services",
  description:
    "EQUILINKS is a duly registered practice in Ghana offering confidential, culturally responsive counselling and psychological assessments, with EAP services since 2011.",
  url: "https://equilinks.org",
  established: 2011,
  email: "info@equilinks.org",
  phones: ["055 997 6323"],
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

export const socialImage = {
  url: "/icon.png",
  width: 512,
  height: 512,
  alt: `${site.name} logo`
} as const;

export const address = site.address;

export const fullAddress = `${address.line1}, ${address.locality}, ${address.postalCode}, ${address.region}, ${address.country}`;

export const mapQuery = encodeURIComponent(fullAddress);

export const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;

/* Google Maps embed for the practice's own listing, from Google Maps → Share → Embed a map. */
export const mapEmbedUrl =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3970.6430277144664!2d-0.05694192501428796!3d5.619609794361488!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfdf870c611c0749%3A0x215063c40346b0fb!2sEQUILINKS%20Counselling%20and%20Psychological%20Services!5e0!3m2!1sen!2sgh!4v1796034769598!5m2!1sen!2sgh";

export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}
