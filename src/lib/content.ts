import "server-only";
import { unstable_cache } from "next/cache";
import { menu } from "@/data/menu";
import type { MenuItem, SiteContent } from "@/types/menu";
import { readContent } from "./storage";

export const CONTENT_TAG = "site-content";

/** What the public pages show. Refreshed as soon as the owner saves. */
export const getContent = unstable_cache(
  async () => (await readContent()).content,
  ["site-content"],
  { tags: [CONTENT_TAG], revalidate: 1800 },
);

/** The published menu with the owner's prices, stock and photos applied. */
export function liveMenu(content: SiteContent): MenuItem[] {
  return menu
    .filter((item) => item.status === "published")
    .map((item) => {
      const change = content.dishes[item.id];
      if (!change) return item;
      return {
        ...item,
        price: change.price,
        available: change.available,
        photo: change.photo ? { src: change.photo, alt: item.name } : item.photo,
      };
    });
}

export function currentOffers(content: SiteContent) {
  // en-CA writes dates as YYYY-MM-DD.
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kathmandu" }).format(new Date());
  return content.offers.filter((offer) => !offer.until || offer.until >= today);
}
