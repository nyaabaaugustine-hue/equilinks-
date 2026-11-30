import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./ui-refresh.css";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Footer } from "@/components/Footer";
import { MobileActionBar } from "@/components/MobileActionBar";
import { ServiceRequestSlide } from "@/components/ServiceRequestSlide";
import { Navbar } from "@/components/Navbar";
import { JsonLd } from "@/components/JsonLd";
import { ConversationDialogProvider } from "@/components/ConversationDialogProvider";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { site } from "@/content/site";

// Variable fonts are self-hosted from src/app/fonts (SIL Open Font License, licences alongside the files),
// so the build has no network dependency and the browser never contacts Google.
const display = localFont({
  src: [
    { path: "./fonts/cormorant-garamond-var.woff2", weight: "500 700", style: "normal" },
    { path: "./fonts/cormorant-garamond-var-italic.woff2", weight: "500 700", style: "italic" }
  ],
  variable: "--font-display",
  display: "swap",
  fallback: ["Georgia", "serif"]
});

const body = localFont({
  src: [{ path: "./fonts/dm-sans-var.woff2", weight: "400 700", style: "normal" }],
  variable: "--font-body",
  display: "swap",
  fallback: ["Arial", "sans-serif"]
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Equilinks | Counselling & Psychological Services",
    template: "%s | Equilinks"
  },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    title: "Equilinks | Your Mental Wellbeing Matters",
    description: site.description,
    type: "website",
    siteName: site.name,
    locale: "en_GH",
    url: "/"
  },
  twitter: {
    card: "summary_large_image",
    title: "Equilinks | Your Mental Wellbeing Matters",
    description: site.description
  },
  robots: { index: true, follow: true }
};

export const viewport: Viewport = {
  themeColor: "#f7f4ec",
  colorScheme: "light"
};

const practiceJsonLd = {
  "@context": "https://schema.org",
  "@type": ["MedicalBusiness", "LocalBusiness"],
  "@id": `${site.url}#practice`,
  name: site.legalName,
  alternateName: site.name,
  url: site.url,
  description: site.description,
  email: site.email,
  telephone: site.phones[0],
  foundingDate: String(site.established),
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.line1,
    addressLocality: site.address.locality,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: "GH"
  },
  areaServed: { "@type": "AdministrativeArea", name: "Greater Accra, Ghana" },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "17:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday", "Sunday"],
      opens: "13:00",
      closes: "17:00"
    }
  ]
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      {/* Browser extensions (ClickUp, ColorZilla) add attributes to <body> before hydration;
          suppressHydrationWarning covers that element's attributes only. */}
      <body suppressHydrationWarning>
        <ConversationDialogProvider>
          <a className="skip-link" href="#main-content">Skip to main content</a>
          <AnnouncementBar />
          <Navbar />
          <main id="main-content" tabIndex={-1}>
            {children}
          </main>
          <Footer />
          <WhatsAppButton />
          <MobileActionBar />
          <ServiceRequestSlide />
          <JsonLd data={practiceJsonLd} />
        </ConversationDialogProvider>
      </body>
    </html>
  );
}
