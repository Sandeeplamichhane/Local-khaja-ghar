import { MapPin, MessageCircle } from "lucide-react";
import { site } from "@/data/site";
import { generalOrderUrl } from "@/lib/whatsapp";
import { Tapari } from "./Tapari";

export function Location() {
  const extras = [
    { label: "Opening hours", value: site.openingHours },
    { label: "Email", value: site.email, href: `mailto:${site.email}` },
  ].filter((row) => row.value);

  return (
    <section
      id="location"
      aria-labelledby="location-heading"
      className="relative isolate overflow-hidden bg-forest py-11 text-cream md:py-20"
    >
      <Tapari className="turn absolute -right-52 -bottom-64 -z-10 w-[36rem] text-amber/25 md:-top-24 md:-right-40 md:bottom-auto md:w-[54rem]" />
      <div className="shell">
        <h2 id="location-heading" className="text-4xl leading-tight md:text-6xl">
          Zero, Pokhara
        </h2>
        <dl className="mt-5 grid max-w-3xl gap-4 text-lg md:mt-8 md:grid-cols-2">
          <div>
            <dt className="text-cream/70">Location</dt>
            <dd className="mt-1 font-semibold">{site.address}</dd>
          </div>
          <div>
            <dt className="text-cream/70">WhatsApp</dt>
            <dd className="mt-1 font-semibold tabular-nums">
              <a href={generalOrderUrl} target="_blank" rel="noopener noreferrer" className="hover:text-amber">
                {site.whatsappDisplay}
              </a>
            </dd>
          </div>
          {extras.map((row) => (
            <div key={row.label}>
              <dt className="text-cream/70">{row.label}</dt>
              <dd className="mt-1 font-semibold whitespace-pre-line">
                {row.href ? <a href={row.href}>{row.value}</a> : row.value}
              </dd>
            </div>
          ))}
        </dl>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ember">
            <MapPin size={20} aria-hidden />
            Get directions
          </a>
          <a href={generalOrderUrl} target="_blank" rel="noopener noreferrer" className="btn btn-glass">
            <MessageCircle size={20} aria-hidden />
            Message us
          </a>
        </div>
      </div>
    </section>
  );
}
