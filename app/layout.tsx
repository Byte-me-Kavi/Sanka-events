import type { Metadata, Viewport } from "next";
import { Abhaya_Libre, Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import WhatsAppButton from "./components/WhatsAppButton";
import { siteUrl } from "./site";
import { contact, editions } from "./content";

const display = Abhaya_Libre({
  variable: "--font-display",
  subsets: ["latin", "sinhala"],
  weight: ["500", "700", "800"],
});

const body = Hanken_Grotesk({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "SANKA | Snehaye Nagaraya, the City of Love",
  description:
    "SANKA presents Snehaye Nagaraya, the City of Love: six sold-out concerts in Kandy and Colombo with the legends of Sinhala song. Plus wedding and event management, stage, sound, lighting, bands and LED walls.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Snehaye Nagaraya, the City of Love",
    description: "Six sold-out nights in Kandy and Colombo. Presented by SANKA.",
    images: ["/images/crowd-1.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
};

function toIso(date: string) {
  const t = Date.parse(`${date} 12:00 UTC`);
  return Number.isNaN(t) ? undefined : new Date(t).toISOString().slice(0, 10);
}

// Structured data so Google can show SANKA as a business and list its concerts
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#org`,
      name: "SANKA",
      slogan: "Just for entertainment",
      url: siteUrl,
      logo: `${siteUrl}/images/sanka-logo.png`,
      email: contact.email,
      telephone: contact.phone,
      areaServed: "LK",
      description:
        "Event and wedding management, concert production, stage, sound, lighting, bands and LED walls in Sri Lanka.",
    },
    ...editions.map((e) => ({
      "@type": "MusicEvent",
      name: `Snehaye Nagaraya ${e.number}${e.subtitle ? `, ${e.subtitle}` : ""}`,
      startDate: toIso(e.date),
      eventStatus: "https://schema.org/EventScheduled",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      location: {
        "@type": "Place",
        name: e.venue,
        address: { "@type": "PostalAddress", addressLocality: e.city, addressCountry: "LK" },
      },
      organizer: { "@id": `${siteUrl}/#org` },
      ...(e.lineup.length ? { performer: e.lineup.map((name) => ({ "@type": "Person", name })) } : {}),
    })),
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: "try{if(sessionStorage.getItem('sanka-intro')==='1')document.documentElement.classList.add('seen-intro')}catch(e){}",
          }}
        />
      </head>
      <body>
        {children}
        <WhatsAppButton />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
