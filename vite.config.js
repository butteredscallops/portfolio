import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Relative base ensures assets work on both root (user.github.io) and subpath (user.github.io/repo) GitHub Pages
  base: './',
  plugins: [react(), tailwindcss()],
});
