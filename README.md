# Local Khaja Ghar

Restaurant website with a digital menu, cart and WhatsApp ordering.
Built with Next.js, React, TypeScript and Tailwind CSS.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Change the menu

Everything is in `src/data/menu.ts`.

| To do this | Change this |
| --- | --- |
| Set a price | `price: null` to `price: 150` |
| Mark as sold out | `available: false` |
| Hide a dish | `status: "draft"` |
| Show on the home page | `popular: true` |
| Add a dish | Copy a block; change `id`, `name` and `category` |
| Remove a dish | Delete its block |

A dish with no price shows "Price available on enquiry" and cannot be added to
the cart. Do not add alcohol or tobacco: everything in this file can be ordered.

## Change photos

Save the photo in `public/photos`, then change its `src` in
`src/data/photos.ts`, for example `src: "/photos/steam-momo.jpg"`. Photos about
1600px wide and under 400 KB work well. The current photos are illustrative and
used under the [Unsplash License](https://unsplash.com/license); each
photographer is named in that file.

## Change business details

WhatsApp number, address, map link, opening hours, email and social links are in
`src/data/site.ts`. Empty details stay hidden.

## Domain

Set `NEXT_PUBLIC_SITE_URL` (for example `https://www.example.com`) in the hosting
settings and redeploy. Canonical links, the sitemap and share previews use it.
