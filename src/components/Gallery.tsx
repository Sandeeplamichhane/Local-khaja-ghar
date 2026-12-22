import { photos } from "@/data/photos";
import { cn } from "@/lib/utils";
import { FoodImage } from "./FoodImage";

const shots = [
  { photo: photos.galleryTable, className: "col-span-2 aspect-[3/2] md:col-span-4 md:aspect-auto" },
  { photo: photos.galleryTea, className: "aspect-[3/4] md:col-span-2 md:aspect-auto" },
  { photo: photos.galleryFolded, className: "aspect-[3/4] md:col-span-2 md:aspect-auto" },
  { photo: photos.galleryStreet, className: "col-span-2 aspect-[3/2] md:col-span-4 md:aspect-auto" },
];

export function Gallery() {
  return (
    <section id="gallery" aria-labelledby="gallery-heading" className="pb-16 md:pb-28">
      <div className="shell">
        <h2 id="gallery-heading" className="text-4xl text-forest md:text-6xl">
          Gallery
        </h2>
        <div className="mt-8 grid grid-cols-2 gap-3 md:mt-12 md:auto-rows-[26rem] md:grid-cols-6 md:gap-5">
          {shots.map(({ photo, className }) => (
            <FoodImage
              key={photo.src}
              photo={photo}
              sizes="(min-width: 768px) 60vw, 100vw"
              className={cn("reveal group rounded-md", className)}
              imageClassName="transition-transform duration-1000 ease-out-soft group-hover:scale-[1.04]"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
