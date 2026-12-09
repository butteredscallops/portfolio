# Achievement Photos

Place your achievement photos (certificates, hackathon demos, award photos, etc.) in this folder, then reference them in `src/data/portfolio.js` under `achievements`:

```js
image: `${BASE}achievements/hackathon.jpg`,
imageAlt: 'AI Systems Hackathon finalist photo',
```

- Recommended aspect ratio: `16:10` or `4:3` landscape (e.g., `1200×750 px`).
- Supported formats: `.jpg`, `.png`, `.webp`.
- Leave `image: ''` on any achievement if you want a text-only entry.
