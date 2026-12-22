"use client";

import { useEffect, useSyncExternalStore } from "react";
import type { Category, MenuItem } from "@/types/menu";

export type Lang = "en" | "ne";

const nepaliDigits = (text: string) => text.replace(/\d/g, (d) => "०१२३४५६७८९"[Number(d)]);

const en = {
  brand: "Local Khaja Ghar",
  headline: ["Good food.", "Great taste.", "Great moments."],
  menu: "Menu",
  gallery: "Gallery",
  location: "Location",
  address: "Zero, Pokhara, Nepal",
  search: "Search for a dish",
  clearSearch: "Clear search",
  categories: "Menu categories",
  all: "All",
  shown: (n: number) => `${n} ${n === 1 ? "dish" : "dishes"} shown`,
  noMatch: "No dish matches your search",
  fullMenu: "Show the full menu",
  order: "Order",
  orderDish: (dish: string) => `Order ${dish} on WhatsApp`,
  add: (dish: string) => `Add ${dish}`,
  remove: (dish: string) => `Remove ${dish}`,
  less: (dish: string) => `One less ${dish}`,
  more: (dish: string) => `One more ${dish}`,
  unavailable: "Unavailable",
  price: (amount: number) => `NPR ${amount.toLocaleString("en-IN")}`,
  number: (n: number) => String(n),
  offers: "Offers",
  until: (day: string) =>
    `Until ${new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", timeZone: "UTC" }).format(new Date(`${day}T00:00:00Z`))}`,
  yourOrder: "Your order",
  openOrder: (n: number) => `Your order, ${n} ${n === 1 ? "item" : "items"}`,
  items: (n: number) => `${n} ${n === 1 ? "item" : "items"}`,
  viewOrder: "View order",
  close: "Close",
  empty: "Your cart is empty",
  seeMenu: "See the menu",
  noPrice: "Price available on enquiry",
  total: "Total",
  name: "Name",
  phone: "Contact number",
  instructions: "Additional instructions (optional)",
  nameError: "Enter your name.",
  phoneError: "Enter a 10-digit mobile number, like 98XXXXXXXX.",
  send: "Order on WhatsApp",
  pressSend: "Press send in WhatsApp to place your order.",
  openAgain: "Open WhatsApp again",
  sent: "Sent, start a new order",
  directions: "Directions",
  map: "Map to Local Khaja Ghar",
  whatsapp: "WhatsApp",
  message: {
    one: (dish: string) => `Hello Local Khaja Ghar!\n\nI want to order ${dish}.`,
    general: "Hello Local Khaja Ghar!\n\nI want to order.",
    hello: "Hello Local Khaja Ghar!",
    intro: "I would like to place an order.",
    name: "Customer name",
    phone: "Contact",
    items: "Items",
    askTotal: "Total: please tell me the price",
    total: "Total",
    instructions: "Additional instructions",
    confirm: "Please confirm my order.",
  },
};

type Words = typeof en;

const ne: Words = {
  brand: "लोकल खाजा घर",
  headline: ["मीठो खाना", "उत्कृष्ट स्वाद", "रमाइला पल"],
  menu: "मेनु",
  gallery: "ग्यालरी",
  location: "ठेगाना",
  address: "जिरो, पोखरा, नेपाल",
  search: "खाना खोज्नुहोस्",
  clearSearch: "खोज हटाउनुहोस्",
  categories: "मेनुका प्रकार",
  all: "सबै",
  shown: (n) => `${nepaliDigits(String(n))} परिकार`,
  noMatch: "यस्तो परिकार भेटिएन",
  fullMenu: "पूरा मेनु हेर्नुहोस्",
  order: "अर्डर",
  orderDish: (dish) => `${dish} व्हाट्सएपमा अर्डर गर्नुहोस्`,
  add: (dish) => `${dish} थप्नुहोस्`,
  remove: (dish) => `${dish} हटाउनुहोस्`,
  less: (dish) => `${dish} एउटा घटाउनुहोस्`,
  more: (dish) => `${dish} एउटा थप्नुहोस्`,
  unavailable: "अहिले उपलब्ध छैन",
  price: (amount) => `रु ${nepaliDigits(amount.toLocaleString("en-IN"))}`,
  number: (n) => nepaliDigits(String(n)),
  offers: "अफर",
  until: (day) => {
    const months = ["जनवरी", "फेब्रुअरी", "मार्च", "अप्रिल", "मे", "जुन", "जुलाई", "अगस्ट", "सेप्टेम्बर", "अक्टोबर", "नोभेम्बर", "डिसेम्बर"];
    const [, month, date] = day.split("-").map(Number);
    return `${months[month - 1]} ${nepaliDigits(String(date))} सम्म`;
  },
  yourOrder: "तपाईंको अर्डर",
  openOrder: (n) => `तपाईंको अर्डर, ${nepaliDigits(String(n))} वटा`,
  items: (n) => `${nepaliDigits(String(n))} वटा`,
  viewOrder: "अर्डर हेर्नुहोस्",
  close: "बन्द गर्नुहोस्",
  empty: "तपाईंले अहिलेसम्म केही थप्नुभएको छैन",
  seeMenu: "मेनु हेर्नुहोस्",
  noPrice: "मूल्य सोधेपछि थाहा हुन्छ",
  total: "जम्मा",
  name: "नाम",
  phone: "सम्पर्क नम्बर",
  instructions: "थप कुरा (ऐच्छिक)",
  nameError: "आफ्नो नाम लेख्नुहोस्।",
  phoneError: "१० अङ्कको मोबाइल नम्बर लेख्नुहोस्।",
  send: "व्हाट्सएपमा अर्डर गर्नुहोस्",
  pressSend: "अर्डर पठाउन व्हाट्सएपमा सेन्ड थिच्नुहोस्।",
  openAgain: "फेरि व्हाट्सएप खोल्नुहोस्",
  sent: "पठाएँ, नयाँ अर्डर गर्छु",
  directions: "बाटो हेर्नुहोस्",
  map: "लोकल खाजा घरको नक्सा",
  whatsapp: "व्हाट्सएप",
  message: {
    one: (dish) => `नमस्ते लोकल खाजा घर!\n\nम ${dish} अर्डर गर्न चाहन्छु।`,
    general: "नमस्ते लोकल खाजा घर!\n\nम अर्डर गर्न चाहन्छु।",
    hello: "नमस्ते लोकल खाजा घर!",
    intro: "म अर्डर गर्न चाहन्छु।",
    name: "नाम",
    phone: "सम्पर्क",
    items: "परिकार",
    askTotal: "जम्मा: कृपया मूल्य बताउनुहोस्",
    total: "जम्मा",
    instructions: "थप कुरा",
    confirm: "कृपया मेरो अर्डर पक्का गर्नुहोस्।",
  },
};

const words = { en, ne };
const KEY = "local-khaja-ghar-lang";
const listeners = new Set<() => void>();
let current: Lang | null = null;

function read(): Lang {
  if (current === null) {
    try {
      current = window.localStorage.getItem(KEY) === "ne" ? "ne" : "en";
    } catch {
      current = "en";
    }
  }
  return current;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function setLang(lang: Lang) {
  current = lang;
  try {
    window.localStorage.setItem(KEY, lang);
  } catch {
    // Private browsing: the choice lasts until the page is closed.
  }
  listeners.forEach((listener) => listener());
}

export function useLang() {
  const lang = useSyncExternalStore<Lang>(subscribe, read, () => "en");
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  const nameOf = (entry: MenuItem | Category) => (lang === "ne" && entry.nameNe) || entry.name;
  return { lang, t: words[lang], nameOf };
}
