# Narasimha Sai Chilmakuri — Portfolio

[![Live site](https://img.shields.io/badge/live-narasimhasaichilmakuri.netlify.app-0f766e)](https://narasimhasaichilmakuri.netlify.app)
[![Build](https://github.com/discreteBody/discretebodyPortfolio/actions/workflows/build.yml/badge.svg)](https://github.com/discreteBody/discretebodyPortfolio/actions/workflows/build.yml)
[![Hosted on Netlify](https://img.shields.io/badge/hosted%20on-Netlify-00C7B7?logo=netlify&logoColor=white)](https://narasimhasaichilmakuri.netlify.app)

Personal site of **Narasimha Sai Chilmakuri**, SDE-2 backend engineer at Raymedis. I build Java and Spring Boot backends on AWS, and the gRPC services that connect them to real-time medical imaging hardware.

**→ [narasimhasaichilmakuri.netlify.app](https://narasimhasaichilmakuri.netlify.app)**

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/preview-dark.png">
  <img alt="Portfolio homepage" src="docs/preview.png">
</picture>

## What's on the site

- **Experience:** SDE-2 and SDE-1 at Raymedis, Software Engineering Intern at Zoho
- **Projects:** [Sharded Saga Wallet](https://github.com/discreteBody/Wallet_Application), [Bandhan](https://github.com/discreteBody/bandhan-x), [Document Q&A (RAG)](https://github.com/discreteBody/Chat-Application-With-RAG) and more
- **Skills, education and contact**

## Tech stack

| Area | Choice |
| --- | --- |
| UI | React 19, TypeScript |
| Styling | Tailwind CSS v4, self-hosted Inter and JetBrains Mono |
| Build | Vite, build-time pre-rendering |
| Hosting | Netlify (auto-deploys from `main`) |
| CI | GitHub Actions build check |

## Project structure

```
src/
  data/profile.ts     # all site content: experience, projects, skills, links
  App.tsx             # page sections
  components/Icons.tsx
  main.tsx            # client entry (hydrates the pre-rendered HTML)
  entry-server.tsx    # build-time render
scripts/prerender.mjs # injects rendered HTML into dist/index.html
public/               # favicon, OG image, robots.txt, sitemap.xml
```

## Editing content

Everything shown on the site lives in [`src/data/profile.ts`](src/data/profile.ts). Components only render it.

To show the Resume button, add `public/resume.pdf` and set `RESUME_URL = '/resume.pdf'` in that file.

## Run locally

Requires Node.js 20+.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # type-check, build and pre-render into dist/
npm run preview  # serve the production build
```

## SEO

- Full page content pre-rendered into the HTML, so crawlers and link previews see it without JavaScript
- Title, description, canonical URL, Open Graph and Twitter card with a 1200×630 preview image
- JSON-LD `ProfilePage` / `Person` structured data with LinkedIn, GitHub and Codolio `sameAs` links
- `robots.txt`, `sitemap.xml` and Google Search Console verification
- Light and dark mode, semantic HTML, keyboard focus styles and a skip link
- Long-lived caching for hashed assets and basic security headers (`netlify.toml`)

## Contact

[chilamakuri604@gmail.com](mailto:chilamakuri604@gmail.com) · [LinkedIn](https://www.linkedin.com/in/discretebody/) · [GitHub](https://github.com/discreteBody) · [Codolio](https://codolio.com/profile/discretebody)

---

© Narasimha Sai Chilmakuri. The code is shared for reference; please don't republish the content as your own.
