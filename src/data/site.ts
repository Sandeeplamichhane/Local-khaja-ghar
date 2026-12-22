/** Business details used across the whole website. Edit them here only. */
export const site = {
  name: "Local Khaja Ghar",
  /** Country code first, digits only. */
  whatsapp: "9779816197756",
  whatsappDisplay: "+977 981-6197756",
  /** Google Plus Code 7MW56X7C+JF. */
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=7MW56X7C%2BJF",
  coordinates: { latitude: 28.21406, longitude: 83.97119 },

  /** These stay hidden on the website until they are filled in. */
  email: "",
  openingHours: "",
  facebook: "",
  instagram: "",
};

export const navLinks = [
  { href: "/#menu", word: "menu" },
  { href: "/#gallery", word: "gallery" },
  { href: "/#location", word: "location" },
] as const;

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
