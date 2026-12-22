import Link from "next/link";
import { navLinks, site } from "@/data/site";
import { generalOrderUrl } from "@/lib/whatsapp";
import { LogoMark } from "./Tapari";

export function Footer() {
  const social = [
    { label: "Facebook", href: site.facebook },
    { label: "Instagram", href: site.instagram },
  ].filter((link) => link.href);

  return (
    <footer className="bg-forest-deep text-cream">
      <div className="shell grid gap-9 py-12 md:grid-cols-[1.4fr_1fr_1fr] md:py-16">
        <div>
          <p className="flex items-center gap-3 font-display text-3xl">
            <LogoMark className="size-10 text-amber" />
            {site.name}
          </p>
          <p className="mt-4 text-cream/80">{site.address}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 md:grid-cols-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="inline-block py-2 hover:text-amber">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <ul>
          <li>
            <a
              href={generalOrderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block py-2 tabular-nums hover:text-amber"
            >
              WhatsApp {site.whatsappDisplay}
            </a>
          </li>
          {social.map((link) => (
            <li key={link.label}>
              <a href={link.href} target="_blank" rel="noopener noreferrer" className="inline-block py-2 hover:text-amber">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="shell pb-8 text-sm text-cream/70">
        <p className="border-t border-cream/15 pt-6">
          Food photos are illustrative, from{" "}
          <a href="https://unsplash.com" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
            Unsplash
          </a>
          .
        </p>
      </div>
    </footer>
  );
}
