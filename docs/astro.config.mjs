import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import { fileURLToPath } from 'url';
import path from 'path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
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
