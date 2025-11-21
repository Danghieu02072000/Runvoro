#!/usr/bin/env node
const { build } = require('vite');
const { resolve } = require('path');
const { readdirSync } = require('fs');

async function buildEntry(filePath, name) {
  console.log('Building entry', name);
  await build({
    configFile: resolve(__dirname, '..', 'vite.config.js'),
    build: {
      outDir: 'assets',
      emptyOutDir: false,
      rollupOptions: {
        input: filePath,
        output: {
          entryFileNames: `${name}.js`,
          format: 'es',
          inlineDynamicImports: true,
        },
      },
      minify: false,
    },
  });
}

(async () => {
  const reactDir = resolve(__dirname, '..', 'src', 'react', 'entries');
  let files = [];
  try {
    files = readdirSync(reactDir, { withFileTypes: true })
      .filter((d) => d.isFile() && /\.(js|jsx)$/.test(d.name))
      .map((d) => d.name);
  } catch (e) {
    console.error('Could not read src/react:', e.message);
    process.exit(1);
  }

  for (const f of files) {
    const name = f.replace(/\.(js|jsx)$/, '');
    const full = resolve(reactDir, f);
    try {
      await buildEntry(full, name);
    } catch (err) {
      console.error('Build failed for', f, err);
      process.exit(1);
    }
  }
  console.log('All entries built');
})();
