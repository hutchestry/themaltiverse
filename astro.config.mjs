import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://hutchestry.github.io',
  base: '/themaltiverse',
  vite: { plugins: [tailwindcss()] },
});
