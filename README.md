# Narasimha Sai Chilmakuri — Portfolio

Personal site of Narasimha Sai Chilmakuri, SDE-2 backend engineer at Raymedis (Java 21, Spring Boot, AWS, Kafka, gRPC).

**Live:** https://narasimhasaichilmakuri.netlify.app

## Stack

React 19 · TypeScript · Tailwind CSS v4 · Vite, deployed on Netlify.

The page is pre-rendered at build time (`src/entry-server.tsx` + `scripts/prerender.mjs`), so search engines and link previews get the full HTML without running JavaScript. The browser then hydrates it.

## Editing content

All text lives in [`src/data/profile.ts`](src/data/profile.ts): experience, projects, skills, links. Components only render it.

To show the Resume button, add `public/resume.pdf` and set `RESUME_URL = '/resume.pdf'` in that file.

## Run locally

Requires Node.js 20+.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # type-check, build and pre-render into dist/
npm run preview  # serve dist/
```

## SEO

- Pre-rendered HTML, one `h1`, semantic sections
- Title, description, canonical URL, Open Graph and Twitter card with a 1200×630 preview image
- JSON-LD `ProfilePage` / `Person` structured data with `sameAs` links
- `robots.txt`, `sitemap.xml`, Google Search Console verification file
- Self-hosted fonts, long-lived caching for hashed assets (`netlify.toml`)
