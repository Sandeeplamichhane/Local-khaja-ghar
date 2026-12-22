import { site, siteUrl } from "@/data/site";

/** Only confirmed facts. No ratings, prices or opening hours are claimed. */
export function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": `${siteUrl}/#restaurant`,
    name: site.name,
    url: siteUrl,
    telephone: `+${site.whatsapp}`,
    servesCuisine: "Nepali",
    hasMenu: `${siteUrl}/#menu`,
    hasMap: site.mapsUrl,
    geo: { "@type": "GeoCoordinates", ...site.coordinates },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Zero",
      addressLocality: "Pokhara",
      addressCountry: "NP",
    },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
