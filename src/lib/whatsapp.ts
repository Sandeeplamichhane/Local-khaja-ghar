import { site } from "@/data/site";
import type { CartLine } from "./cart";
import { formatPrice } from "./utils";

export interface Customer {
  name: string;
  phone: string;
  instructions: string;
}

export type CustomerErrors = Partial<Record<keyof Customer, string>>;

export function whatsappUrl(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const generalOrderUrl = whatsappUrl(
  `Hello ${site.name}!\n\nI would like to place an order.`,
);

export function priceEnquiryUrl(dish: string) {
  return whatsappUrl(`Hello ${site.name}!\n\nWhat is the price of ${dish}?`);
}

export function orderMessage(lines: CartLine[], customer: Customer) {
  const total = lines.reduce((sum, l) => sum + l.item.price * l.quantity, 0);
  const instructions = customer.instructions.trim();
  return [
    `Hello ${site.name}!`,
    "",
    "I would like to place an order.",
    "",
    `Customer name: ${customer.name.trim()}`,
    `Contact: ${customer.phone.trim()}`,
    "",
    "Items:",
    ...lines.map((l) => `${l.item.name} x ${l.quantity}`),
    "",
    `Total: ${formatPrice(total)}`,
    ...(instructions ? ["", "Additional instructions:", instructions] : []),
    "",
    "Please confirm my order.",
  ].join("\n");
}

export function offerUrl(offer: string) {
  return whatsappUrl(`Hello ${site.name}!\n\nI would like this offer: ${offer}`);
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
  const errors: CustomerErrors = {};
  if (customer.name.trim().length < 2) errors.name = "Enter your name.";
  if (!isValidPhone(customer.phone)) {
    errors.phone = "Enter a 10-digit mobile number, like 98XXXXXXXX.";
  }
  return errors;
}
