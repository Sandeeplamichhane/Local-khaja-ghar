/** Business details used across the whole website. Edit them here only. */
export const site = {
  name: "Local Khaja Ghar",
  /** Country code first, digits only. */
  whatsapp: "9779816197756",
  whatsappDisplay: "+977 981-6197756",
  address: "Zero, Pokhara, Nepal",
  /** Replace with the restaurant's own Google Maps link when you have it. */
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Zero%2C%20Pokhara%2C%20Nepal",

  /** These stay hidden on the website until they are filled in. */
  email: "",
  openingHours: "",
  facebook: "",
  instagram: "",
};

export const navLinks = [
  { href: "/menu", label: "Menu" },
  { href: "/#about", label: "About" },
  { href: "/#gallery", label: "Gallery" },
  { href: "/#location", label: "Location" },
];

/**
 * The website's address. Set NEXT_PUBLIC_SITE_URL once a domain is chosen,
 * e.g. https://www.example.com. Until then Vercel's own address is used.
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");
