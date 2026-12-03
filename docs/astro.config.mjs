import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import { fileURLToPath } from 'url';
import path from 'path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Deploy targets:
// - Vercel / Cloudflare Pages: works as-is, no extra config needed
// - GitHub Pages: set site='https://<user>.github.io' and base='/<repo>'
export default defineConfig({
  output: 'static',
  integrations: [tailwind({ applyBaseStyles: false })],
  vite: {
    resolve: {
      alias: {
        '@cipline/tokens': path.resolve(__dirname, '../packages/tokens/src/index.css'),
        '@cipline/ui': path.resolve(__dirname, '../packages/ui/src/index.css'),
        '@cipline/core': path.resolve(__dirname, '../packages/core/dist/index.js'),
      },
    },
  },
});
