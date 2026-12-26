# Project Photos

Place project screenshots or architecture diagrams in this folder, then reference them on any project in `src/data/portfolio.js`:

- **Single photo:**
  ```js
  image: `${BASE}projects/my-project.png`,
  imageAlt: 'Screenshot of my project',
  ```
- **Multiple photos (gallery):**
  ```js
  images: [
    { src: `${BASE}projects/shot-1.png`, alt: '...', caption: 'Overview' },
    { src: `${BASE}projects/shot-2.png`, alt: '...', caption: 'Architecture' },
  ],
  ```
