import type { Category, MenuItem } from "@/types/menu";
import { photos } from "./photos";

/**
 * THE MENU: everything customers see comes from this file.
 *
 *  Set a price      price: null   ->  price: 150
 *  Sold out         available: false
 *  Hide a dish      status: "draft"
 *  Show on home     popular: true
 *  Add a dish       copy a block, then change the id, name and category
 *  Remove a dish    delete its block
 *
 * A dish without a price shows "Price available on enquiry" and cannot be
 * ordered online. A category with no published dishes is hidden.
 *
 * Never add alcohol or tobacco here: everything in this file can be ordered.
 */

export const categories: Category[] = [
  { id: "khaaja", name: "Khaaja" },
  { id: "snacks", name: "Snacks" },
  { id: "fusion", name: "Fusion" },
  { id: "momo", name: "Momo" },
  { id: "fast-food", name: "Fast food" },
  { id: "meals", name: "Meals" },
  { id: "beverages", name: "Beverages" },
];

export const menu: MenuItem[] = [
  // Khaaja
  {
    id: "khaja-set",
    name: "Khaja Set",
    category: "khaaja",
    description: "A full Nepali snack plate.",
    photo: photos.khajaSet,
    price: null,
    available: true,
    status: "published",
    popular: true,
  },
  {
    id: "khutta",
    name: "Khutta",
    category: "khaaja",
    description: "Trotters, the Nepali way.",
    photo: photos.spices,
    price: null,
    available: true,
    status: "published",
  },
  {
    id: "sphepali",
    name: "Sphepali",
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
    category: "snacks",
    description: "Tangy, spicy and crunchy.",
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
    category: "fusion",
    price: null,
    available: true,
    status: "draft",
  },

  // Momo
  {
    id: "steam-momo",
    name: "Steam Momo",
    category: "momo",
    description: "Soft steamed dumplings.",
    photo: photos.steamMomo,
    price: null,
    available: true,
    status: "published",
    popular: true,
  },
  {
    id: "fried-momo",
    name: "Fried Momo",
    category: "momo",
    description: "Golden and crisp outside.",
    photo: photos.friedMomo,
    price: null,
    available: true,
    status: "published",
  },
  {
    id: "chilli-momo",
    name: "Chilli Momo",
    category: "momo",
    description: "Tossed in hot chilli sauce.",
    photo: photos.chilliMomo,
    price: null,
    available: true,
    status: "published",
    popular: true,
  },

  // Fast food
  {
    id: "chowmein",
    name: "Chowmein",
    category: "fast-food",
    description: "Stir-fried noodles, hot from the pan.",
    photo: photos.chowmein,
    price: null,
    available: true,
    status: "published",
  },
  {
    id: "fried-rice",
    name: "Fried Rice",
    category: "fast-food",
    description: "Rice tossed over high heat.",
    photo: photos.friedRice,
    price: null,
    available: true,
    status: "published",
  },

  // Meals
  {
    id: "dal-bhat",
    name: "Dal Bhat",
    category: "meals",
    description: "Rice and lentils, Nepal's everyday meal.",
    photo: photos.dalBhat,
    price: null,
    available: true,
    status: "published",
    popular: true,
  },

  // Beverages (non-alcoholic only)
  {
    id: "tea",
    name: "Tea",
    category: "beverages",
    description: "Served hot.",
    photo: photos.tea,
    price: null,
    available: true,
    status: "published",
  },
  {
    id: "coffee",
    name: "Coffee",
    category: "beverages",
    description: "Served hot.",
    photo: photos.coffee,
    price: null,
    available: true,
    status: "published",
  },
  {
    id: "soft-drinks",
    name: "Soft Drinks",
    category: "beverages",
    description: "Served cold.",
    photo: photos.softDrink,
    price: null,
    available: true,
    status: "published",
  },
];

export const publishedMenu = menu.filter((item) => item.status === "published");

export const visibleCategories = categories.filter((category) =>
  publishedMenu.some((item) => item.category === category.id),
);
