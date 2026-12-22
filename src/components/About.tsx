import { photos } from "@/data/photos";
import { FoodImage } from "./FoodImage";

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="bg-cream">
      <div className="grid md:grid-cols-2">
        <FoodImage
          photo={photos.about}
          sizes="(min-width: 768px) 50vw, 100vw"
          className="aspect-square md:aspect-auto md:min-h-[44rem]"
        />
        <div className="flex items-center px-5 py-14 md:px-14 md:py-24 lg:px-24">
          <div className="max-w-xl">
            <h2 id="about-heading" className="text-4xl leading-tight text-forest md:text-6xl md:leading-[1.08]">
              A khaja ghar for all of Pokhara
            </h2>
            <p className="mt-6 text-lg leading-relaxed md:mt-8 md:text-xl md:leading-relaxed">
              In Nepal, a khaja ghar is where you go for a good snack, a plate of momo or a proper
              meal. Ours is at Zero, Pokhara.
            </p>
            <p className="mt-4 text-lg leading-relaxed md:text-xl md:leading-relaxed">
              Come for chatpat and tea, share a khaja set with friends, or sit down to dal bhat.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
