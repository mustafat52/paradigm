# Paradigm Website

Architecture | Interior | Engineering — Next.js 15 + App Router.

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Notes
- Placeholder images live in `public/images/` — replace `hero.jpg`, `about.jpg`,
  `project1-4.jpg`, and `blog1-3.jpg` with real client assets.
- Update metadata/contact details in `app/layout.tsx` and `components/Footer.tsx`.
- Animations (GSAP + Lenis) initialize in `app/page.tsx` on mount.

## Deploy
Push to GitHub, then import the repo at https://vercel.com/new (framework auto-detects as Next.js).
