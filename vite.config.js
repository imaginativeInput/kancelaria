import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  plugins: [
    vue({
      template: {
        // The example pages are ported 1:1 from static HTML; keep whitespace exactly as authored.
        compilerOptions: { whitespace: 'preserve' },
      },
    }),
  ],
});
