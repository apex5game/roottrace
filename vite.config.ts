import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import {
  questionBankPlugin,
  subjectOfVirtualModule,
} from './scripts/vite-question-bank-plugin.ts';

const rootDir = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(rootDir, 'data');

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), questionBankPlugin(dataDir)],
  build: {
    target: 'es2022',
    sourcemap: false,
    chunkSizeWarningLimit: 2500,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (/[\\/]node_modules[\\/](react|react-dom|scheduler)[\\/]/.test(id)) return 'vendor-react';
          if (/[\\/]node_modules[\\/]katex[\\/]/.test(id)) return 'vendor-math';
          if (/[\\/]node_modules[\\/](cytoscape|cytoscape-dagre|dagre)[\\/]/.test(id)) {
            return 'vendor-graph';
          }
          if (/[\\/]data[\\/](manifest|dependencies)\.json$/.test(id) || id.endsWith('virtual:rt-topics')) {
            return 'dataset-graph';
          }
          // One lazily loaded chunk per subject (questions + lessons): subject-math, subject-english, ...
          const subject = subjectOfVirtualModule(id);
          if (subject) return `subject-${subject}`;
          return undefined;
        },
      },
    },
  },
  test: {
    environment: 'node',
    include: ['tests/**/*.test.ts'],
  },
});
