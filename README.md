# VK International Limited

Next.js site for VK International Limited. Push this `vk-international` folder to GitHub. Do not commit `node_modules` or `.next` (both are in `.gitignore`). The Stitch HTML folders next to this app are design source only and are not required to run the site.

Light theme is the default. Dark mode is the navbar icon.

## Setup

```bash
cd vk-international
npm install
npm run dev
```

Open http://localhost:3000.

Optional: set `NEXT_PUBLIC_SITE_URL` to the public origin so Open Graph URLs resolve correctly.

## Scripts

| Script | Purpose |
|---|---|
| `npm run dev` | Development server |
| `npm run lint` | ESLint |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |

## Structure

- `src/app` — App Router pages, `not-found`, favicon (`icon.svg`), and `api/contact`
- `src/components` — Navbar, footer, forms, and shared UI
- `src/data/site.ts` — navigation, contact details, home stats, logos, testimonials
- `src/data/content.ts` — services, procurement catalog, FAQs, projects, case study
- `public/images` — images copied from the Stitch export, grouped by page

## Editing content

Change copy in `src/data`, not in the page components.

- Site-wide phone, email, address, and WhatsApp: `src/data/site.ts` (`contact`)
- Home services and featured projects: `src/data/site.ts`
- Services, FAQs, catalog, principles, and the project list: `src/data/content.ts`

A new project needs a `slug`, `category` (one of the filter labels), `title`, `body`, and `image` path. The case study route is `/projects/[slug]`.

## Contact form

Every form posts JSON to `POST /api/contact`. The route checks name, email, and message length and returns `{ ok: true }` or `{ ok: false, errors }`. Sending mail is marked with a TODO in `src/app/api/contact/route.ts` until an email provider is connected.
# vkinternationallimited.com
# vkinternationallimited.com
# vkinternationallimited.com
