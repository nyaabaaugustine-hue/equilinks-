import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "../language-flags.css";
import "../globals.css";
import "../ui-refresh.css";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Footer } from "@/components/Footer";
import { MobileActionBar } from "@/components/MobileActionBar";
import { ServiceRequestSlide } from "@/components/ServiceRequestSlide";
import { ScrollToTop } from "@/components/ScrollToTop";
import { Navbar } from "@/components/Navbar";
import { JsonLd } from "@/components/JsonLd";
import { ConversationDialogProvider } from "@/components/ConversationDialogProvider";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { directionsUrl, site, socialImage } from "@/content/site";

// Variable fonts are self-hosted from src/app/fonts (SIL Open Font License, licences alongside the files),
// so the build has no network dependency and the browser never contacts Google.
const display = localFont({
  src: [
    { path: "../fonts/cormorant-garamond-var.woff2", weight: "500 700", style: "normal" },
    { path: "../fonts/cormorant-garamond-var-italic.woff2", weight: "500 700", style: "italic" }
  ],
  variable: "--font-display",
  display: "swap",
  fallback: ["Georgia", "serif"]
});

const body = localFont({
  src: [{ path: "../fonts/dm-sans-var.woff2", weight: "400 700", style: "normal" }],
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
  // Title and description are deliberately left out: metadata merging keeps a
  // parent value for any page that does not override it, so setting them here
  // would make every page share the homepage preview. Each route declares its
  // own, and Next falls back to it for the social tags.
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_GH",
    url: "/",
    images: [socialImage]
  },
  twitter: {
    card: "summary_large_image",
    images: [socialImage.url]
  },
  robots: { index: true, follow: true }
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light"
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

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
  // Coordinates are the centre of the practice's own Google Maps listing, taken
  // from the embed in `src/content/site.ts`; they are not a new claim.
  geo: {
    "@type": "GeoCoordinates",
    latitude: 5.619609794361488,
    longitude: -0.05694192501428796
  },
  hasMap: directionsUrl,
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

export default async function RootLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const allMessages = await getMessages();
  const messages = {
    Common: allMessages.Common,
    Navigation: allMessages.Navigation,
    LanguageSwitcher: allMessages.LanguageSwitcher,
    ContactPage: allMessages.ContactPage,
    Forms: allMessages.Forms
  };
  const common = await getTranslations("Common");
  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} className={`${display.variable} ${body.variable}`}>
      {/* Browser extensions (ClickUp, ColorZilla) add attributes to <body> before hydration;
          suppressHydrationWarning covers that element's attributes only. */}
      <body suppressHydrationWarning>
        <NextIntlClientProvider messages={messages}>
        <ConversationDialogProvider>
          <a className="skip-link" href="#main-content">{common("skipToMain")}</a>
          <AnnouncementBar />
          <Navbar />
          <main id="main-content" tabIndex={-1}>
            {children}
          </main>
          <Footer />
          <WhatsAppButton />
          <MobileActionBar />
          <ServiceRequestSlide />
          <ScrollToTop />
          <JsonLd data={practiceJsonLd} />
        </ConversationDialogProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
