import { defineConfig } from 'vite';
import path from 'path';

export default defineConfig({
  root: '.',
  resolve: {
    alias: {
      '@cipline/tokens': path.resolve(__dirname, '../packages/tokens/src'),
      '@cipline/ui': path.resolve(__dirname, '../packages/ui/src'),
    },
  },
});
