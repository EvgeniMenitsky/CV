# CV — Yauheni Mianitski

A personal résumé website for a Full Stack QA Engineer. It is a single-page site with bilingual content (English / Russian), dark and light themes, a responsive layout, and a PDF résumé download.

The site is fully static and designed to be published via **GitHub Pages**.

## What's included

- EN and RU versions of all text.
- Automatic browser language detection: Russian → RU, anything else → EN.
- A manual language switcher. The choice is saved in `localStorage`.
- A theme switcher. It defaults to the system theme, and the choice is saved.
- A responsive layout from 320px, a mobile menu, and an active section highlighted in the navigation.
- Smooth reveal animations with `prefers-reduced-motion` support.
- An English PDF résumé (the original) and a Russian PDF résumé.
- Open Graph / Twitter meta tags, JSON-LD, a favicon, an OG image, and an Apple touch icon.
- A GitHub Actions workflow for building and publishing.

## Tech stack

- React 19
- Vite 8
- TypeScript
- Tailwind CSS v4
- Onest (a variable font with Cyrillic support, loaded locally, without Google Fonts)

No backend, no UI kits, and no third-party services for the contact form.

## Running locally

You need **Node.js 22.12 or newer** (24 LTS recommended) and npm.

```bash
npm install
npm run dev
```

Vite will open a local address like `http://localhost:5173/`.

Other commands:

```bash
npm run typecheck   # TypeScript check
npm run build       # production build into dist/
npm run preview     # local preview of the production build
```

## Project structure

```text
.
├── .github/workflows/deploy.yml   # build and publish to GitHub Pages
├── pdf-src/ru-cv.html             # HTML source of the Russian PDF
├── public/
│   ├── cv/
│   │   ├── Yauheni_Mianitski_QA_CV_EN.pdf
│   │   └── Yauheni_Mianitski_QA_CV_RU.pdf
│   ├── favicon.svg
│   ├── apple-touch-icon.png
│   ├── og-image.png
│   └── robots.txt
├── src/
│   ├── components/                # sections and UI components
│   ├── content/                   # texts: en.ts, ru.ts, types
│   ├── hooks/                     # active section, scroll
│   ├── i18n/                      # language detection and storage
│   ├── lib/                       # asset paths
│   ├── theme/                     # theme and its storage
│   ├── App.tsx
│   ├── index.css                  # design styles, responsive rules
│   └── main.tsx
├── scripts/check-node.mjs         # clear Node version check before startup
├── index.html
├── vite.config.ts
├── package.json
└── package-lock.json
```