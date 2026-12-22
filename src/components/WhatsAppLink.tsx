"use client";

import { openWhatsApp, whatsappUrl } from "@/lib/whatsapp";

type Props = { message: string } & Omit<React.ComponentProps<"a">, "href" | "onClick">;

/** Opens WhatsApp with the message already written. */
export function WhatsAppLink({ message, ...props }: Props) {
  const url = whatsappUrl(message);
  return (
    <a
      {...props}
      href={url}
      rel="noopener noreferrer"
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey) return;
        event.preventDefault();
        openWhatsApp(url);
      }}
    />
  );
}
