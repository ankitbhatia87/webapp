# Ankit Bhatia – Portfolio

Personal portfolio and photography site, built with Next.js (App Router), TypeScript and Tailwind CSS.

## What's in it

- **Portfolio (V1, served at `/`):** a single page with a full-height banner, a scrolling highlights band, the PUREST engineering principles, skills, work highlights and a milestones timeline.
- **Navigation:** a right-side icon rail on desktop (with a scroll-spy that highlights the section in view) and a full-screen menu on smaller screens.
- **Photography (`/photography`):** a filterable gallery with a lightbox. Photos are managed from a private, sign-in-protected admin area and stored in Vercel Blob.
- **V2 (`/v2`):** an experimental redesign, kept separate from V1.

The site aims for WCAG 2.1 AA: real links and buttons, visible focus, keyboard-friendly dialogs, sufficient colour contrast and respect for `prefers-reduced-motion`.

## Tech stack

| | |
|---|---|
| Framework | Next.js 16.5 (App Router, Turbopack) |
| UI | React 19 |
| Language | TypeScript 5 |
| Styling | Tailwind CSS 4 (CSS-based configuration in `src/app/globals.css`) |
| Motion | Framer Motion 12 |
| Auth | NextAuth (credentials, admin only) |
| Storage | Vercel Blob (photos and résumé) |
| Fonts | Outfit and Geist via `next/font`; Poppins and Euclid Circular B self-hosted |
| Linting | ESLint 9 |

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in your own values
npm run dev
```

Open http://localhost:3000.

`.env.example` lists every environment variable the app reads. Real values belong only in `.env.local`, which is git-ignored. Without the storage variables the site still runs: the gallery is empty and the résumé falls back to `public/pdf/resume.pdf`.

## Scripts

```bash
npm run dev     # development server
npm run build   # production build
npm run start   # serve the production build
npm run lint    # ESLint
```

## Project structure

```
src/
├── app/
│   ├── page.tsx          # V1 home page: mounts the sections in order
│   ├── layout.tsx        # root layout, fonts, metadata
│   ├── globals.css       # Tailwind theme tokens and global styles
│   ├── components/       # shared UI atoms (Button, Card, Heading, Reveal, …)
│   ├── features/         # one folder per page section (Banner, Navigation, Work, …)
│   ├── hooks/            # shared hooks (useMediaQuery, useActiveSection)
│   ├── utils/            # helpers and motion tokens
│   ├── photography/      # gallery page
│   ├── admin/            # gallery management (sign-in required)
│   ├── api/              # route handlers (photos, résumé, auth)
│   └── v2/               # experimental redesign
└── lib/                  # auth helpers and shared types
public/                   # fonts, images, fallback résumé
```

## Contributing conventions

V1 follows an atomic component structure (props in `interface.ts`, variants in `enum.ts`, content in `data.ts`) with accessibility and performance checks before every change. The full guide, including the component catalogue and the definition of done, is in [`.agents/skills/v1-development`](.agents/skills/v1-development/SKILL.md).

## License

© Ankit Bhatia. All rights reserved.
