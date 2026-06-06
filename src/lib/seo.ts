/**
 * Central SEO + business data for Lila's Carwash.
 * Single source of truth used by metadata, sitemap, robots, manifest and JSON-LD.
 */

export const SITE_URL = "https://lilascarwash.com";

export const BUSINESS = {
  name: "Lila's Carwash",
  legalName: "Lila's Carwash Mobile Detailing",
  tagline: "Premium Mobile Auto Detailing — We Come To You",
  description:
    "Premium mobile car wash and auto detailing in Los Angeles and the San Fernando Valley. We come to you — home, office or anywhere. Exterior hand wash, interior detailing, ceramic coating, paint correction and more. Book in English or Spanish via WhatsApp.",
  phone: "+18187938003",
  phoneDisplay: "(818) 793-8003",
  phoneAlt: "+18187932397",
  phoneAltDisplay: "(818) 932-7397",
  email: "angelicalhernandez@gmail.com",
  whatsapp: "https://wa.me/18187938003",
  // Mobile service — no storefront. Valley-central coordinates (Van Nuys hub, 818 area).
  geo: { latitude: 34.1866, longitude: -118.4487 },
  region: "Los Angeles, CA",
  priceRange: "$$",
  hours: { opens: "07:00", closes: "19:00" }, // Mon–Sun
  logo: `${SITE_URL}/images/logo.webp`,
  ogImage: `${SITE_URL}/images/hero.webp`,
} as const;

/** Cities / neighborhoods the mobile service covers — primary local-SEO targets. */
export const SERVICE_AREAS = [
  "Los Angeles",
  "San Fernando Valley",
  "Burbank",
  "Glendale",
  "Pasadena",
  "Sherman Oaks",
  "Studio City",
  "North Hollywood",
  "Van Nuys",
  "Encino",
  "Woodland Hills",
  "Tarzana",
  "Northridge",
  "Reseda",
  "Calabasas",
  "Hollywood",
  "West Hollywood",
  "Beverly Hills",
] as const;

/** Service catalog — mirrors the on-page services for the JSON-LD OfferCatalog. */
export const SERVICES = [
  {
    name: "Exterior Hand Wash",
    description:
      "Hand wash with premium soap, wheel cleaning, tire shine and a streak-free dry for a showroom finish.",
  },
  {
    name: "Interior Detailing",
    description:
      "Deep vacuum, dashboard conditioning, leather treatment and full interior deep clean.",
  },
  {
    name: "Ceramic Coating",
    description:
      "Long-lasting ceramic protection that repels water, dirt and UV rays.",
  },
  {
    name: "Paint Correction",
    description:
      "Multi-step polishing to remove swirl marks, scratches and oxidation.",
  },
  {
    name: "Full Detail Package",
    description:
      "Complete inside-out transformation: exterior wash, clay bar, polish, interior deep clean and protection.",
  },
  {
    name: "Wheel & Tire Care",
    description: "Rim polishing, tire dressing and protective wheel sealant.",
  },
  {
    name: "Engine Bay Detailing",
    description: "Safe degreasing and detailing of your engine bay.",
  },
  {
    name: "Headlight Restoration",
    description: "Clear up foggy, yellowed headlights for safer night driving.",
  },
] as const;

/** SEO keyword set focused on local + bilingual intent. */
export const KEYWORDS = [
  "mobile car wash Los Angeles",
  "mobile detailing Los Angeles",
  "car detailing near me",
  "mobile car wash San Fernando Valley",
  "ceramic coating Los Angeles",
  "interior car detailing LA",
  "paint correction Los Angeles",
  "auto detailing Burbank",
  "car detailing Sherman Oaks",
  "mobile car wash Van Nuys",
  "lavado de autos a domicilio Los Angeles",
  "detallado de autos Los Angeles",
  "car wash that comes to you",
  "Lila's Carwash",
];
