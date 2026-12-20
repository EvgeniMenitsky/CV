import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const siteUrl = (process.env.VITE_SITE_URL ?? 'https://example.github.io').replace(/\/+$/, '');

export default defineConfig({
  // Relative asset URLs make the build work both at the root of a
  // <username>.github.io site and under a project path such as /cv/.
  base: './',
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'cv-site-url',
      transformIndexHtml(html) {
        return html.replaceAll('%SITE_URL%', siteUrl);
      },
    },
  ],
});
