import type { Category, MenuItem } from "@/types/menu";
import { photos } from "./photos";

/**
 * THE MENU: the list of dishes. Prices, sold-out dishes and photos can also be
 * changed from /admin; what is saved there wins over this file.
 *
 *  Set a price      price: null   ->  price: 150
 *  Sold out         available: false
 *  Hide a dish      status: "draft"
 *  Add a dish       copy a block, then change the id, name and category
 *  Remove a dish    delete its block
 *
 * A dish without a price can still be ordered; the WhatsApp message asks for
 * the price. A category with no published dishes is hidden.
 *
 * Never add alcohol or tobacco here: everything in this file can be ordered.
 */

export const categories: Category[] = [
  { id: "khaaja", name: "Khaaja", nameNe: "खाजा" },
  { id: "snacks", name: "Snacks", nameNe: "स्न्याक्स" },
  { id: "fusion", name: "Fusion", nameNe: "फ्युजन" },
  { id: "momo", name: "Momo", nameNe: "मोमो" },
  { id: "fast-food", name: "Fast food", nameNe: "फास्ट फुड" },
  { id: "meals", name: "Meals", nameNe: "खाना" },
  { id: "beverages", name: "Beverages", nameNe: "पेय पदार्थ" },
];

export const menu: MenuItem[] = [
  // Khaaja
  {
    id: "khaja-set",
    name: "Khaja Set",
    nameNe: "खाजा सेट",
    category: "khaaja",
    description: "A full Nepali snack plate.",
    descriptionNe: "एकै थालमा नेपाली खाजा।",
    photo: photos.khajaSet,
    price: null,
    available: true,
    status: "published",
  },
  {
    id: "khutta",
    name: "Khutta",
    nameNe: "खुट्टा",
    category: "khaaja",
    description: "Trotters, the Nepali way.",
    descriptionNe: "नेपाली शैलीको खुट्टा।",
    photo: photos.spices,
    price: null,
    available: true,
    status: "published",
  },
  {
    id: "sphepali",
    name: "Sphepali",
    nameNe: "स्फेपाली",
    category: "khaaja",
    photo: photos.spiceSpoons,
    price: null,
    available: true,
    status: "published",
  },

  // Snacks
  {
    id: "chatpat",
    name: "Chatpat",
    nameNe: "चटपट",
    category: "snacks",
    description: "Tangy, spicy and crunchy.",
    descriptionNe: "अमिलो, पिरो र कुरकुरे।",
    photo: photos.chatpat,
    price: null,
    available: true,
    status: "published",
  },

  // Fusion
  {
    // Hidden until the owner confirms exactly what this product is.
    id: "khukhuri-fusion",
    name: "Khukhuri Fusion",
    nameNe: "खुकुरी फ्युजन",
    category: "fusion",
    price: null,
    available: true,
    status: "draft",
  },

  // Momo
  {
    id: "steam-momo",
    name: "Steam Momo",
    nameNe: "स्टिम मोमो",
    category: "momo",
    description: "Soft steamed dumplings.",
    descriptionNe: "बाफमा पाकेको नरम मोमो।",
    photo: photos.steamMomo,
    price: null,
    available: true,
    status: "published",
  },
  {
    id: "fried-momo",
    name: "Fried Momo",
    nameNe: "फ्राइड मोमो",
    category: "momo",
    description: "Golden and crisp outside.",
    descriptionNe: "बाहिर सुनौलो र कुरकुरे।",
    photo: photos.friedMomo,
    price: null,
    available: true,
    status: "published",
  },
  {
    id: "chilli-momo",
    name: "Chilli Momo",
    nameNe: "चिल्ली मोमो",
    category: "momo",
    description: "Tossed in hot chilli sauce.",
    descriptionNe: "पिरो चिल्ली ससमा।",
    photo: photos.chilliMomo,
    price: null,
    available: true,
    status: "published",
  },

  // Fast food
  {
    id: "chowmein",
    name: "Chowmein",
    nameNe: "चाउमिन",
    category: "fast-food",
    description: "Stir-fried noodles, hot from the pan.",
    descriptionNe: "तातो भुटेको चाउमिन।",
    photo: photos.chowmein,
    price: null,
    available: true,
    status: "published",
  },
  {
    id: "fried-rice",
    name: "Fried Rice",
    nameNe: "फ्राइड राइस",
    category: "fast-food",
    description: "Rice tossed over high heat.",
    descriptionNe: "चर्को आँचमा भुटेको भात।",
    photo: photos.friedRice,
    price: null,
    available: true,
    status: "published",
  },

  // Meals
  {
    id: "dal-bhat",
    name: "Dal Bhat",
    nameNe: "दाल भात",
    category: "meals",
    description: "Rice and lentils, Nepal's everyday meal.",
    descriptionNe: "हरेक दिनको नेपाली खाना।",
    photo: photos.dalBhat,
    price: null,
    available: true,
    status: "published",
  },

  // Beverages (non-alcoholic only)
  {
    id: "tea",
    name: "Tea",
    nameNe: "चिया",
    category: "beverages",
    description: "Served hot.",
    descriptionNe: "तातो।",
    photo: photos.tea,
    price: null,
    available: true,
    status: "published",
  },
  {
    id: "coffee",
    name: "Coffee",
    nameNe: "कफी",
    category: "beverages",
    description: "Served hot.",
    descriptionNe: "तातो।",
    photo: photos.coffee,
    price: null,
    available: true,
    status: "published",
  },
  {
    id: "soft-drinks",
    name: "Soft Drinks",
    nameNe: "कोल्ड ड्रिङ्क्स",
    category: "beverages",
    description: "Served cold.",
    descriptionNe: "चिसो।",
    photo: photos.softDrink,
    price: null,
    available: true,
    status: "published",
  },
];
