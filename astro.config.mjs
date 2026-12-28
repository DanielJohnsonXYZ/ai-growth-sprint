import { defineConfig } from 'astro/config';

// Tailwind is applied through PostCSS (postcss.config.mjs) and src/styles/global.css,
// because the old @astrojs/tailwind integration does not support Astro 7.
export default defineConfig({
  site: 'https://humanapprovedai.com',
});
