import { photos } from "@/data/photos";
import type { GalleryPhoto } from "@/types/menu";
import { FoodImage } from "./FoodImage";

const starters = [photos.galleryTable, photos.galleryTea, photos.galleryFolded, photos.galleryStreet];

/** The owner's photos come first; starter photos only fill the empty places. */
export function Gallery({ own }: { own: GalleryPhoto[] }) {
  const mine = own.map(({ photo }) => ({ src: photo, alt: "Local Khaja Ghar" }));
  const shots = [...mine, ...starters.slice(0, Math.max(0, 4 - mine.length))];

  return (
    <section id="gallery" aria-labelledby="gallery-heading" className="pb-12 md:pb-20">
      <div className="shell">
        <h2 id="gallery-heading" className="text-[1.75rem] text-forest md:text-4xl">
          Gallery
        </h2>
        <div className="mt-4 grid grid-cols-2 gap-2 md:mt-6 md:grid-cols-4 md:gap-4">
          {shots.map((photo) => (
            <FoodImage
              key={photo.src}
              photo={photo}
              sizes="(min-width: 768px) 25vw, 50vw"
              className="aspect-square rounded-md"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
