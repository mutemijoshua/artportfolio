# Artist portfolio

A portfolio site built with Next.js 16, React 19 and Tailwind CSS 4, ready to deploy on Vercel.

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. Edits show up instantly.

## Make it yours

| What                                              | Where                                 |
| ------------------------------------------------- | ------------------------------------- |
| Name, photo, bio, email, WhatsApp, social links   | `src/content/site.ts`                 |
| Artworks (and their details)                      | `src/content/artworks.ts`             |
| Artwork image files and your portrait             | `src/content/images/`                 |
| Colours and fonts                                 | `src/app/globals.css`                 |
| The turning cylinder on the home page             | `src/components/HeroCarousel.tsx`     |

**To add a piece:** drop the image into `src/content/images/`, import it at the top of
`src/content/artworks.ts`, and add an entry to the list. The placeholder images are generated —
delete them once your own work is in.

**The home page hero** turns through the first `heroCount` pieces in `artworks.ts` (set in `site.ts`;
6–10 looks best). The text under each painting is the first paragraph of its `description`.
To change the speed or look, edit `INTERVAL`, `SPACING` and `SIDE_SCALE` at the top of
`HeroCarousel.tsx`.

## Deploy

Push to GitHub, then import the repo at vercel.com/new. Every push to `main` redeploys.
After the first deploy, set `url` in `src/content/site.ts` to your live address.

## Commands

- `npm run dev` — local development server
- `npm run build` — production build (run this before pushing to catch errors)
- `npm run lint` — check code for common mistakes
