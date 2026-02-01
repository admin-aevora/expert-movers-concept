import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://expertmover.ae"),
  title: {
    default: "Expert Mover | Professional Movers & Packers in Dubai",
    template: "%s | Expert Mover Dubai",
  },
  description:
    "Fast, reliable moves across the UAE. Professional movers & packers in Dubai since 2009. Residential, office, international moves. Get a free quote today. 24/7 support.",
  keywords: [
    "movers Dubai",
    "packers Dubai",
    "moving company Dubai",
    "relocation Dubai",
    "office movers Dubai",
    "villa movers Dubai",
    "international moving UAE",
    "storage Dubai",
    "furniture movers Dubai",
    "Expert Mover",
  ],
  authors: [{ name: "Expert Mover" }],
  openGraph: {
    type: "website",
    locale: "en_AE",
    url: "https://expertmover.ae",
    siteName: "Expert Mover",
    title: "Expert Mover | Professional Movers & Packers in Dubai",
    description:
      "Fast, reliable moves across the UAE. Professional movers & packers since 2009. Get a free quote today.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Expert Mover - Professional Movers & Packers in Dubai",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Expert Mover | Professional Movers & Packers in Dubai",
    description:
      "Fast, reliable moves across the UAE. Get a free quote today.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "YOUR_GOOGLE_VERIFICATION_CODE",
  },
};

// JSON-LD Structured Data for LocalBusiness
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MovingCompany",
  name: "Expert Mover",
  image: "https://expertmover.ae/og-image.jpg",
  "@id": "https://expertmover.ae",
  url: "https://expertmover.ae",
  telephone: "+971558896400",
  email: "info@expertmover.ae",
  address: {
    "@type": "PostalAddress",
    streetAddress: "The Executive Tower, Near Business Bay Metro Station",
    addressLocality: "Dubai",
    addressCountry: "AE",
    postalCode: "23100",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 25.1841,
    longitude: 55.2612,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.8",
    reviewCount: "850",
    bestRating: "5",
  },
  priceRange: "$$",
  areaServed: {
    "@type": "GeoCircle",
    geoMidpoint: {
      "@type": "GeoCoordinates",
      latitude: 25.2048,
      longitude: 55.2708,
    },
    geoRadius: "100000",
  },
  serviceType: [
    "Residential Moving",
    "Office Moving",
    "International Moving",
    "Packing Services",
    "Storage Solutions",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
