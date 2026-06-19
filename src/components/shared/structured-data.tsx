import { site } from "@/lib/site";

/**
 * LocalBusiness / Restaurant structured data for rich results and local SEO.
 * Rendered once in the root layout.
 */
export function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": `${site.url}/#restaurant`,
    name: site.name,
    description: site.shortDescription,
    url: site.url,
    telephone: site.phone,
    priceRange: site.priceRange,
    servesCuisine: [
      "American",
      "Burgers",
      "Wings",
      "Late Night Food",
      "Comfort Food",
    ],
    image: `${site.url}/opengraph-image`,
    sameAs: [site.instagramUrl],
    address: {
      "@type": "PostalAddress",
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.geo.latitude,
      longitude: site.geo.longitude,
    },
    openingHoursSpecification: site.hours.schema.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.day,
      opens: h.opens,
      closes: h.closes,
    })),
    areaServed: {
      "@type": "City",
      name: `${site.city}, ${site.stateAbbr}`,
    },
    potentialAction: {
      "@type": "OrderAction",
      target: site.orderUrl,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
