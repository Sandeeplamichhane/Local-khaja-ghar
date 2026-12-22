# Local Khaja Ghar

Restaurant website with a digital menu, cart and WhatsApp ordering.
Built with Next.js, React, TypeScript and Tailwind CSS.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Admin page

Open `/admin` on the website to post offers, change prices and photos, mark a
dish as sold out and add gallery photos. Changes show on the site straight away.

It needs two settings in Vercel:

- `ADMIN_PASSWORD`: 10 characters or more. Changing it signs every device out.
- A connected Blob store (`BLOB_READ_WRITE_TOKEN` is added automatically).

Redeploy after changing a setting.

## Change the menu

The list of dishes is in `src/data/menu.ts`. Prices, stock and photos saved in
`/admin` win over this file.

| To do this | Change this |
| --- | --- |
| Set a price | `price: null` to `price: 150` |
| Mark as sold out | `available: false` |
| Set the Nepali name | `nameNe: "चटपट"` |
| Hide a dish | `status: "draft"` |
| Add a dish | Copy a block; change `id`, `name` and `category` |
| Remove a dish | Delete its block |

A dish with no price can still be ordered: the WhatsApp message asks for the
price. Do not add alcohol or tobacco: everything in this file can be ordered.

## Languages

All English and Nepali wording is in `src/lib/i18n.ts`.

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
