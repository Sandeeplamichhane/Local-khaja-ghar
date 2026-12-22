"use client";

import { photos } from "@/data/photos";
import { useLang } from "@/lib/i18n";
import type { GalleryPhoto } from "@/types/menu";
import { FoodImage } from "./FoodImage";

/** The restaurant itself is always shown. */
const place = [photos.restaurantTable, photos.restaurantSeats];
const starters = [photos.galleryTable, photos.galleryTea, photos.galleryFolded, photos.galleryStreet];

/** The owner's photos come first; starter photos only fill the empty places. */
export function Gallery({ own }: { own: GalleryPhoto[] }) {
  const { t } = useLang();
  const mine = own.map(({ photo }) => ({ src: photo, alt: "Local Khaja Ghar" }));
  const shots = [...place, ...mine, ...starters.slice(0, Math.max(0, 3 - mine.length))];

  return (
    <section id="gallery" aria-label={t.gallery} className="pb-16 md:pb-28">
      <div
        tabIndex={0}
        role="group"
        aria-label={t.gallery}
        className="no-scrollbar flex snap-x gap-4 overflow-x-auto px-5 md:justify-center-safe md:gap-6 md:px-10"
      >
        {shots.map((photo) => (
          <FoodImage
            key={photo.src}
            photo={photo}
            sizes="(min-width: 768px) 22vw, 60vw"
            className="arch mount aspect-[3/4] w-[58%] max-w-72 shrink-0 snap-center md:w-[18%]"
          />
        ))}
      </div>
    </section>
  );
}
