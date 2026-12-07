# Giulia Perna – Portfolio

Personal portfolio of Giulia Perna, exhibitions curator.
Live at **https://giuliaperna02.github.io/portfolio/**

Built with React, Vite and Tailwind CSS. It is a single page; the menu links jump to each section.

## Run it locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev        # live preview at http://localhost:5173/portfolio/
```

## Publish

```bash
npm run deploy     # builds the site and pushes it to the gh-pages branch
```

GitHub Pages serves the `gh-pages` branch. Changes appear online within a few minutes.

## Where to edit the content

| What | File |
|---|---|
| Intro text and buttons | `src/components/sections/Home.jsx` |
| Education, experiences and languages | `src/components/sections/About.jsx` |
| Curatorial projects | `src/components/sections/Projects.jsx` |
| Conferences & seminars | `src/components/sections/Conferences.jsx` |
| Gallery photos and captions | `src/components/sections/Gallery.jsx` (photos in `src/assets/`) |
| Contact details | `src/components/sections/Contact.jsx` |
| Menu links | `src/navLinks.js` |
| CV (Download CV button) | replace `public/Giulia_Perna_CV.pdf`, keeping the same name |
| Thesis (link in the Vertigo internship) | replace `public/Giulia_Perna_Thesis.pdf`, keeping the same name |
| Page title and link preview | `index.html`, preview image `public/og-image.jpg` |

Most content is a plain list at the top of each file, so editing the text there is enough.

## Notes

- `Documents/portfolio-update-2026-12/` holds private working files (thesis draft, original photos) and is excluded from git.
- Run `npm run lint` before publishing to catch mistakes.
