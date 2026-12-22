import { MapPin, MessageCircle } from "lucide-react";
import { site } from "@/data/site";
import { generalOrderUrl } from "@/lib/whatsapp";

export function Location() {
  const extras = [site.openingHours, site.email].filter(Boolean);
  const social = [
    { label: "Facebook", href: site.facebook },
    { label: "Instagram", href: site.instagram },
  ].filter((link) => link.href);

  return (
    <footer id="location" className="bg-forest py-9 text-cream md:py-14">
      <div className="shell md:flex md:items-end md:justify-between">
        <div>
          <h2 className="text-[1.75rem] leading-tight md:text-4xl">{site.name}</h2>
          <p className="mt-1.5 text-lg">{site.address}</p>
          <p className="text-lg tabular-nums">{site.whatsappDisplay}</p>
          {extras.map((line) => (
            <p key={line} className="whitespace-pre-line">
              {line}
            </p>
          ))}
          {social.map((link) => (
            <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className="mr-5 inline-block py-2 underline underline-offset-4">
              {link.label}
            </a>
          ))}
        </div>
        <div className="mt-5 grid grid-cols-2 gap-2.5 md:mt-0 md:flex">
          <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-glass px-3!">
            <MapPin size={19} aria-hidden />
            Directions
          </a>
          <a href={generalOrderUrl} target="_blank" rel="noopener noreferrer" className="btn btn-glass px-3!">
            <MessageCircle size={19} aria-hidden />
            WhatsApp
          </a>
        </div>
      </div>
    </footer>
  );
}
