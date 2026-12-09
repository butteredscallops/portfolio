# Therdie Genesis Zapanta — Personal Portfolio

Minimalist personal portfolio built with React, Vite, and Tailwind CSS, featuring a real-time 9-directional cursor-tracking portrait and automatic GitHub Pages deployment.

## Editing Content Later

All content lives in a single file: **`src/data/portfolio.js`**

- **Personal info & links**: Edit `profile` (name, headline, bio, email, GitHub/LinkedIn URLs).
- **Tech stack**: Edit `about.techStack`.
- **Projects**: Add, edit, or remove items inside `projects`.
- **Achievements**: Add, edit, or remove items inside `achievements` (remove all items to hide the section automatically). Place achievement photos in `public/achievements/` and set each item's `image` path.
- **Interactive portrait photos**: Replace the 9 `.jpg` files in `public/avatar/` (`center.jpg`, `up.jpg`, `down.jpg`, `left.jpg`, `right.jpg`, `up-left.jpg`, `up-right.jpg`, `down-left.jpg`, `down-right.jpg`).

Whenever you edit `src/data/portfolio.js` (locally or directly on GitHub.com) and commit to `main`, GitHub Actions automatically rebuilds and updates your live GitHub Pages site.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```
