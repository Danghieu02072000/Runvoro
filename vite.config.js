import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';
import { readdirSync } from 'fs';

// Tự động scan tất cả file .js/.jsx trong src/react/entries/
function getReactEntries() {
  const reactDir = resolve(__dirname, 'src/react/entries');
  const entries = {};
  
  try {
    const files = readdirSync(reactDir, { withFileTypes: true });
    files.forEach((file) => {
      if (file.isFile() && (file.name.endsWith('.jsx') || file.name.endsWith('.js'))) {
        const name = file.name.replace(/\.(jsx|js)$/, '');
        entries[name] = resolve(reactDir, file.name);
      }
    });
  } catch (e) {
    console.warn('Could not read src/react directory:', e.message);
  }
  
  return entries;
}

export default defineConfig({
  // Ensure Rollup's parser can parse JSX inside .js files
  esbuild: false,
  // public base path so import paths point to /assets/ which matches Shopify asset_url
  base: '/assets/',
  plugins: [
    // Allow the React plugin to transform JSX in both .jsx and .js files
    react({
      // Use the automatic JSX runtime and include .js files so JSX works in .js
      jsx: 'automatic',
      // plugin-react uses `include` to match files to transform
      include: [/\.[tj]sx?$/],
    }),
  ],
  build: {
    outDir: 'assets',
    emptyOutDir: false,
    rollupOptions: {
      input: getReactEntries(),
      output: {
        // emit flat filenames so uploading to Shopify assets is straightforward
        entryFileNames: '[name].js',
        chunkFileNames: '[name].js',
        assetFileNames: '[name][extname]',
        format: 'es'
      },
    },
    minify: false,
  },
});
