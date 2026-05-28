import type { Metadata } from "next";
import { Inter, Rajdhani } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const rajdhani = Rajdhani({
  variable: "--font-rajdhani",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Lila's Carwash | Mobile Auto Detailing in Los Angeles",
  description:
    "Premium mobile car detailing service in Los Angeles. We come to you. Exterior wash, interior detailing, ceramic coating, and more. Book via WhatsApp.",
  keywords: [
    "mobile car detailing",
    "car wash",
    "auto detailing",
    "Los Angeles",
    "ceramic coating",
    "interior detailing",
  ],
  openGraph: {
    title: "Lila's Carwash | Mobile Auto Detailing in Los Angeles",
    description:
      "Premium mobile car detailing service in Los Angeles. We come to you.",
    type: "website",
    locale: "en_US",
  },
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
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
