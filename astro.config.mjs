// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Statik site: Cloudflare Workers dist/ klasörünü statik dosya olarak yayınlar.
export default defineConfig({
  site: 'https://wpfat.net',
  vite: {
    plugins: [tailwindcss()],
  },
});
