import { MessageCircle } from "lucide-react";
import { generalOrderUrl } from "@/lib/whatsapp";

/** Floating button on larger screens. Phones get it inside MobileOrderBar. */
export function WhatsAppButton() {
  return (
    <a
      href={generalOrderUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed right-5 bottom-6 z-30 hidden size-15 place-items-center rounded-full bg-[#25d366] text-forest-deep shadow-[0_10px_30px_-8px_rgb(14_38_27/0.55)] transition-transform hover:-translate-y-0.5 md:grid"
      aria-label="Order on WhatsApp"
    >
      <MessageCircle size={28} />
    </a>
  );
}
