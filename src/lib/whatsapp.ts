import { site } from "@/data/site";
import type { useLang } from "./i18n";
import { orderTotal, type CartLine } from "./utils";

export interface Customer {
  name: string;
  phone: string;
  instructions: string;
}

export type CustomerErrors = { name?: boolean; phone?: boolean };

export function whatsappUrl(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

/**
 * On a phone this opens the WhatsApp app straight from the page, which keeps
 * the written message. On a computer it opens a new tab.
 */
export function openWhatsApp(url: string) {
  if (window.matchMedia("(pointer: coarse)").matches) {
    window.location.href = url;
    return;
  }
  const tab = window.open(url, "_blank");
  if (tab) tab.opener = null;
  else window.location.href = url;
}

export function orderMessage(
  lines: CartLine[],
  customer: Customer,
  { t, nameOf }: Pick<ReturnType<typeof useLang>, "t" | "nameOf">,
) {
  const total = orderTotal(lines);
  const instructions = customer.instructions.trim();
  const m = t.message;
  return [
    m.hello,
    "",
    m.intro,
    "",
    `${m.name}: ${customer.name.trim()}`,
    `${m.phone}: ${customer.phone.trim()}`,
    "",
    `${m.items}:`,
    ...lines.map((l) => `${nameOf(l.item)} x ${l.quantity}`),
    "",
    total === null ? m.askTotal : `${m.total}: ${t.price(total)}`,
    ...(instructions ? ["", `${m.instructions}:`, instructions] : []),
    "",
    m.confirm,
  ].join("\n");
}

/** Accepts Nepali mobiles (with or without +977) and foreign numbers with +. */
export function isValidPhone(input: string) {
  const phone = input
    .replace(/[०-९]/g, (d) => String(d.charCodeAt(0) - 0x0966))
    .replace(/[\s().-]/g, "");
  if (/^(\+?977)?9[678]\d{8}$/.test(phone)) return true;
  return /^\+(?!977)[1-9]\d{7,14}$/.test(phone);
}

export function validateCustomer(customer: Customer): CustomerErrors {
  return {
    name: customer.name.trim().length < 2,
    phone: !isValidPhone(customer.phone),
  };
}
