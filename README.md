# Vem de Tarot

Professional landing page for a tarot reading business. Built to present the
tarot reader, showcase the available consultations, and convert visitors into
WhatsApp contacts.

> **Note:** All prices, durations, phone numbers, social handles, and
> testimonials are **demonstrative placeholder data**. Replace them with real
> values before publishing.

## Live reference

The project was inspired by the navigation and commercial structure of
professional tarot consultation sites, but uses an original visual identity,
copy, and code — nothing was copied from any reference site.

## Stack

- [Next.js](https://nextjs.org/) 16 (App Router)
- [React](https://react.dev/) 19
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/) v4
- [Lucide React](https://lucide.dev/) for icons
- Static export (`output: "export"`) — ready for Cloudflare Pages

No backend, no database, no authentication, and no server-dependent features.

## Prerequisites

- Node.js 18 or newer
- npm (comes with Node.js)

## Install dependencies

```bash
npm install
```

## Run locally

```bash
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Run validations

TypeScript check:

```bash
npx tsc --noEmit
```

ESLint:

```bash
npm run lint
```

## Generate static build

```bash
npm run build
```

This produces the `out/` folder, which contains the fully static site ready to
be deployed to any static host (Cloudflare Pages, Netlify, Vercel, etc.).

## Publish on Cloudflare Pages

1. Push this repository to GitHub on the `main` branch.
2. In the Cloudflare Pages dashboard, create a new project and connect the
   GitHub repository.
3. Configure the build settings:
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
   - **Root directory:** `/` (or the folder containing the project)
4. Save and deploy. Cloudflare Pages will serve the static `out/` folder.

No server functions, API routes, or runtime dependencies are used, so the site
works as pure static HTML/CSS/JS.

## Where to edit content

All editable content is centralized in `src/data/`:

| File | What to edit |
|------|--------------|
| `src/data/config.ts` | Site name, WhatsApp number, Instagram handle, email, city |
| `src/data/consultations.ts` | Consultation names, descriptions, durations, prices, images |
| `src/data/content.ts` | Headlines, section texts, FAQ, depoimentos, CTA, footer |
| `src/lib/utils.ts` | Helper functions (price formatting, WhatsApp links) |

All values are clearly marked as demonstrative and are designed to be easy to
find and replace.

## Project structure

```text
src/app/              # App Router: layout, page, metadata, global CSS
src/components/layout/# Header and Footer
src/components/sections/# Hero, Consultations, About, HowItWorks, Testimonials, FAQ, CTA
src/components/ui/    # Button, Accordion, Container, ScrollToTop
src/data/             # Demonstrative content and configuration
src/lib/              # Utility helpers
public/images/        # Tarot and mystical illustrations (SVG placeholders)
```

## License

This project is a demonstrative implementation for the Vem de Tarot brand.
