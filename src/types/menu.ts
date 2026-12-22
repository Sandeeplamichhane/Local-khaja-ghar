export interface Photo {
  src: string;
  alt: string;
  /** Which part stays visible when the photo is cropped, e.g. "50% 70%". */
  position?: string;
}

export interface Category {
  id: string;
  name: string;
}

export interface MenuItem {
  /** Unique, lowercase, no spaces. Do not change it once the site is live. */
  id: string;
  name: string;
  /** Must match an id in `categories`. */
  category: string;
  description?: string;
  photo?: Photo;
  /** Price in NPR. Use null until the price is decided. */
  price: number | null;
  /** false shows the dish as "Unavailable" and stops orders for it. */
  available: boolean;
  /** "draft" hides the dish from the website completely. */
  status: "published" | "draft";
  /** true shows the dish on the home page. */
  popular?: boolean;
}
