import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Relative base ensures assets resolve properly on GitHub Pages project sites (/Literati/),
  // custom domains (/), and local previews.
  base: './',
  plugins: [react()],
});
