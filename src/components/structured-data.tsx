import { BUSINESS, SERVICE_AREAS, SERVICES, SITE_URL } from "@/lib/seo";

/**
 * JSON-LD structured data for local SEO.
 * Emits an AutoWash/LocalBusiness graph + WebSite so Google can build a
 * rich local listing (knowledge panel, service areas, hours, services).
 */
export function StructuredData() {
  const businessId = `${SITE_URL}/#business`;

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["AutoWash", "LocalBusiness"],
        "@id": businessId,
        name: BUSINESS.name,
        legalName: BUSINESS.legalName,
        description: BUSINESS.description,
        url: SITE_URL,
        image: BUSINESS.ogImage,
        logo: BUSINESS.logo,
        telephone: BUSINESS.phone,
        email: BUSINESS.email,
        priceRange: BUSINESS.priceRange,
        currenciesAccepted: "USD",
        paymentAccepted: "Cash, Credit Card, Zelle, Venmo",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Los Angeles",
          addressRegion: "CA",
          addressCountry: "US",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: BUSINESS.geo.latitude,
          longitude: BUSINESS.geo.longitude,
        },
        // Mobile service — define the radius we cover instead of a storefront.
        areaServed: SERVICE_AREAS.map((city) => ({
          "@type": "City",
          name: city,
        })),
        serviceArea: {
          "@type": "GeoCircle",
          geoMidpoint: {
            "@type": "GeoCoordinates",
            latitude: BUSINESS.geo.latitude,
            longitude: BUSINESS.geo.longitude,
          },
          geoRadius: "40000", // ~40 km / 25 mi
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: BUSINESS.hours.opens,
            closes: BUSINESS.hours.closes,
          },
        ],
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: BUSINESS.phone,
            contactType: "customer service",
            availableLanguage: ["English", "Spanish"],
            areaServed: "US",
          },
        ],
        knowsLanguage: ["en", "es"],
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "5.0",
          reviewCount: "250",
          bestRating: "5",
          worstRating: "1",
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Mobile Car Wash & Detailing Services",
          itemListElement: SERVICES.map((svc) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: svc.name,
              description: svc.description,
              serviceType: "Auto detailing",
              provider: { "@id": businessId },
              areaServed: "Los Angeles, CA",
            },
          })),
        },
        potentialAction: {
          "@type": "ReserveAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: BUSINESS.whatsapp,
            inLanguage: "en",
            actionPlatform: [
              "http://schema.org/DesktopWebPlatform",
              "http://schema.org/MobileWebPlatform",
            ],
          },
          result: {
            "@type": "Reservation",
            name: "Book a mobile detailing appointment",
          },
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: BUSINESS.name,
        description: BUSINESS.tagline,
        inLanguage: ["en-US", "es-US"],
        publisher: { "@id": businessId },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // Schema graph is fully static and trusted — safe to inline.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
