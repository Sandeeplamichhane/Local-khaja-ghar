export interface Photo {
  src: string;
  alt: string;
  /** Which part stays visible when the photo is cropped, e.g. "50% 70%". */
  position?: string;
}

export interface Category {
  id: string;
  name: string;
  /** The name in Nepali. */
  nameNe?: string;
}

export interface MenuItem {
  /** Unique, lowercase, no spaces. Do not change it once the site is live. */
  id: string;
  name: string;
  /** The name in Nepali. */
  nameNe?: string;
  /** Must match an id in `categories`. */
  category: string;
  description?: string;
  descriptionNe?: string;
  photo?: Photo;
  /** Price in NPR. Use null until the price is decided. */
  price: number | null;
  /** false shows the dish as "Unavailable" and stops orders for it. */
  available: boolean;
  /** "draft" hides the dish from the website completely. */
  status: "published" | "draft";
}

/** Everything the owner posts from /admin. */
export interface DishChange {
  price: number | null;
  available: boolean;
  photo?: string;
}

export interface Offer {
  id: string;
  title: string;
  details: string;
  /** Last day of the offer, YYYY-MM-DD. */
  until?: string;
  photo?: string;
}

export interface GalleryPhoto {
  id: string;
  photo: string;
}

export interface SiteContent {
  dishes: Record<string, DishChange>;
  offers: Offer[];
  gallery: GalleryPhoto[];
}
