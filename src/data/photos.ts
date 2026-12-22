import type { Photo } from "@/types/menu";

/**
 * Illustrative food photography, free to use under the Unsplash License.
 * To use the restaurant's own photo, save it in /public/photos and change
 * `src` to e.g. "/photos/steam-momo.jpg".
 */
const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}`;

export const photos = {
  // Abhishek Sanwa Limbu
  hero: {
    src: unsplash("1534422298391-e4f8c172dddb"),
    alt: "Steamed, spinach and pan-fried momo on a wooden table",
  },
  // Sajan Rajbahak
  khajaSet: {
    src: unsplash("1593252719532-53f183016149"),
    alt: "Beaten rice, spiced potato, greens, beans and meat in a leaf plate",
  },
  // Anju Ravindranath
  spices: {
    src: unsplash("1716816211590-c15a328a5ff0"),
    alt: "Dried chilli, turmeric, cumin, cardamom and curry leaves",
  },
  // Pratiksha Mohanty
  spiceSpoons: {
    src: unsplash("1509358271058-acd22cc93898"),
    alt: "Spoons of ground spices with coriander seed and black pepper",
    position: "50% 35%",
  },
  // The restaurant's own photo
  chatpat: {
    src: "/photos/chatpat.jpg",
    alt: "Chatpat: spiced puffed rice with noodles, peanuts, onion and coriander",
  },
  // The restaurant's own photos
  restaurantTable: {
    src: "/photos/restaurant-2.jpg",
    alt: "A table by the window at Local Khaja Ghar in the evening",
  },
  restaurantSeats: {
    src: "/photos/restaurant-1.jpg",
    alt: "Wooden tables and cushioned seats at Local Khaja Ghar",
  },
  // Kabita Darlami
  steamMomo: {
    src: unsplash("1694923450868-b432a8ee52aa"),
    alt: "A plate of steamed momo around a bowl of orange achar",
    position: "50% 66%",
  },
  // Sehajpal Singh
  friedMomo: {
    src: unsplash("1687068283776-fd69669beab8"),
    alt: "Browned, crisp momo with chilli sauces",
    position: "100% 80%",
  },
  // Takashi Yamada
  chilliMomo: {
    src: `${unsplash("1682862279256-b2a9e4f3d22c")}?fit=crop&crop=focalpoint&fp-x=.295&fp-y=.46&fp-z=2.9`,
    alt: "Momo tossed in red chilli sauce with peppers and spring onion",
  },
  // Focused on You
  chowmein: {
    src: unsplash("1634864572865-1cf8ff8bd23d"),
    alt: "Stir-fried noodles piled high with greens and spring onion",
  },
  // Christopher Alvarenga
  friedRice: {
    src: unsplash("1603133872878-684f208fb84b"),
    alt: "A mound of fried rice with peas, carrot and corn",
  },
  // Abhishek Sanwa Limbu
  dalBhat: {
    src: unsplash("1588644525273-f37b60d78512"),
    alt: "Rice on a brass plate with dal, vegetables, greens and achar",
    position: "62% 50%",
  },
  // Ananthan Chithiraikani
  tea: {
    src: unsplash("1683533698664-12ee473e8c9d"),
    alt: "Milk tea in glasses with toasted rusks",
    position: "50% 86%",
  },
  // William Figueroa
  coffee: {
    src: unsplash("1741908269154-fb58dbb1fa4d"),
    alt: "A cup of milk coffee on a dark wooden table",
    position: "50% 46%",
  },
  // Kaffee Meister
  softDrink: {
    src: unsplash("1533007716222-4b465613a984"),
    alt: "Ice dropping into a cold drink",
    position: "50% 78%",
  },
  // Jhigu Bhoye
  galleryTable: {
    src: unsplash("1738291422837-85761f82a10e"),
    alt: "Bowls of spiced meat, potato and dal on a woven mat",
  },
  // Dhruval Upadhyay
  galleryTea: {
    src: unsplash("1693302050215-66ae33076745"),
    alt: "Hot tea poured through a strainer into a cup",
    position: "50% 45%",
  },
  // Matthieu Joannon
  galleryFolded: {
    src: unsplash("1589047133481-02b4a5327d89"),
    alt: "Rows of freshly folded dumplings",
  },
  // Zoshua Colah
  galleryStreet: {
    src: unsplash("1788618992931-a1289ef2da41"),
    alt: "Pots of tomato, onion, coriander and sev for street snacks",
    position: "50% 70%",
  },
} satisfies Record<string, Photo>;
