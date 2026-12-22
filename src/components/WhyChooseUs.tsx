import { MapPin, MessageCircle, UtensilsCrossed } from "lucide-react";

/** Keep these true: only add points the restaurant can stand behind. */
const reasons = [
  {
    icon: UtensilsCrossed,
    title: "Snacks to full meals",
    text: "Khaja, momo, noodles, rice and dal bhat on one menu.",
  },
  {
    icon: MessageCircle,
    title: "Order on WhatsApp",
    text: "Pick your dishes here and send the order straight to us.",
  },
  {
    icon: MapPin,
    title: "Right at Zero",
    text: "Come and eat with us at Zero, Pokhara.",
  },
];

export function WhyChooseUs() {
  return (
    <section aria-labelledby="why-heading" className="py-16 md:py-28">
      <div className="shell">
        <h2 id="why-heading" className="text-4xl text-forest md:text-6xl">
          Why choose us
        </h2>
        <ul className="mt-8 grid md:mt-14 md:grid-cols-3">
          {reasons.map(({ icon: Icon, title, text }) => (
            <li
              key={title}
              className="flex gap-5 border-t border-line py-6 md:block md:border-t-0 md:border-l md:px-8 md:py-2 md:first:border-l-0 md:first:pl-0"
            >
              <Icon size={30} strokeWidth={1.6} aria-hidden className="shrink-0 text-ember" />
              <div className="md:mt-6">
                <h3 className="text-2xl text-forest md:text-3xl">{title}</h3>
                <p className="mt-2 text-ash md:text-lg">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
