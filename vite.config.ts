import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2022',
    sourcemap: false,
    chunkSizeWarningLimit: 4500,
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom'],
          'vendor-math': ['katex'],
          'vendor-graph': ['cytoscape', 'cytoscape-dagre'],
          'dataset-graph': [
            './data/manifest.json',
            './data/topics.json',
            './data/dependencies.json',
          ],
          'dataset-questions': ['./data/questions.json'],
        },
      },
    },
  },
  test: {
    environment: 'node',
    include: ['tests/**/*.test.ts'],
  },
});
