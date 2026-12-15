import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://themaltiverse.com',
  vite: { plugins: [tailwindcss()] },
});
