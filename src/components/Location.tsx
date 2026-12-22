"use client";

import { site } from "@/data/site";
import { useLang } from "@/lib/i18n";
import { LogoMark } from "./Tapari";
import { WhatsAppLink } from "./WhatsAppLink";

export function Location() {
  const { lang, t } = useLang();
  const extras = [site.openingHours, site.email].filter(Boolean);
  const social = [
    { label: "Facebook", href: site.facebook },
    { label: "Instagram", href: site.instagram },
  ].filter((link) => link.href);
  const { latitude, longitude } = site.coordinates;
  const button =
    "btn rounded-full border border-amber text-amber hover:bg-amber hover:text-forest-deep";

  return (
    <footer id="location" className="bg-forest py-12 text-center md:py-20">
      <div className="shell">
        <LogoMark className="mx-auto size-12 text-amber" />
        <h2 className="mt-4 text-3xl md:text-5xl">{t.brand}</h2>
        <p className="mt-2 text-lg">{t.address}</p>
        <p className="text-lg tabular-nums">{site.whatsappDisplay}</p>
        {extras.map((line) => (
          <p key={line} className="whitespace-pre-line">
            {line}
          </p>
        ))}
        {social.map((link) => (
          <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className="mx-3 inline-block py-2 underline underline-offset-4">
            {link.label}
          </a>
        ))}
        <iframe
          title={t.map}
          src={`https://www.google.com/maps?q=${latitude},${longitude}&z=17&hl=${lang}&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="mx-auto mt-7 block h-72 w-full max-w-4xl rounded-xl border border-amber/60 md:h-96"
        />
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className={button}>
            {t.directions}
          </a>
          <WhatsAppLink message={t.message.general} className={button}>
            {t.whatsapp}
          </WhatsAppLink>
        </div>
      </div>
    </footer>
  );
}
