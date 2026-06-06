import type { Metadata, Viewport } from "next";
import { Inter, Rajdhani } from "next/font/google";
import "./globals.css";
import { BUSINESS, KEYWORDS, SITE_URL } from "@/lib/seo";
import { StructuredData } from "@/components/structured-data";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const rajdhani = Rajdhani({
  variable: "--font-rajdhani",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const TITLE = "Mobile Car Wash & Auto Detailing in Los Angeles";
const TITLE_FULL = `Lila's Carwash | ${TITLE}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE_FULL,
    template: "%s | Lila's Carwash",
  },
  description: BUSINESS.description,
  keywords: KEYWORDS,
  applicationName: BUSINESS.name,
  authors: [{ name: BUSINESS.name, url: SITE_URL }],
  creator: BUSINESS.name,
  publisher: BUSINESS.name,
  category: "Automotive Services",
  alternates: {
    canonical: "/",
  },
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  openGraph: {
    title: TITLE_FULL,
    description:
      "Premium mobile car wash & detailing in Los Angeles and the San Fernando Valley. We come to you — book in English or Spanish via WhatsApp.",
    url: SITE_URL,
    siteName: BUSINESS.name,
    type: "website",
    locale: "en_US",
    alternateLocale: ["es_US"],
    images: [
      {
        url: "/images/hero.webp",
        width: 1200,
        height: 630,
        alt: "Lila's Carwash mobile auto detailing in Los Angeles",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE_FULL,
    description:
      "Premium mobile car wash & detailing in Los Angeles. We come to you.",
    images: ["/images/hero.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  manifest: "/manifest.webmanifest",
  // Geo-targeting hints for Los Angeles / San Fernando Valley.
  other: {
    "geo.region": "US-CA",
    "geo.placename": "Los Angeles",
    "geo.position": `${BUSINESS.geo.latitude};${BUSINESS.geo.longitude}`,
    ICBM: `${BUSINESS.geo.latitude}, ${BUSINESS.geo.longitude}`,
  },
  // Paste the token Google Search Console gives you (HTML meta-tag method).
  verification: {
    google: "REPLACE_WITH_GOOGLE_VERIFICATION_TOKEN",
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${rajdhani.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <StructuredData />
        {children}
      </body>
    </html>
  );
}
