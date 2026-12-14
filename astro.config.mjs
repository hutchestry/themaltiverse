import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://swhutch.github.io',
  base: '/themaltiverse',
  vite: { plugins: [tailwindcss()] },
});
