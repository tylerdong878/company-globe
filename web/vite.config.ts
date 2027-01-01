import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

/** The data files in data/ are pretty-printed for review; the built site serves them without the whitespace, which is
 *  a large share of their size and less to parse. Their content (and so their hashed names) is otherwise unchanged. */
function minifyJsonAssets(): Plugin {
  return {
    name: 'minify-json-assets',
    apply: 'build',
    generateBundle(_, bundle) {
      for (const a of Object.values(bundle)) {
        if (a.type !== 'asset' || !a.fileName.endsWith('.json')) continue;
        const text = typeof a.source === 'string' ? a.source : new TextDecoder().decode(a.source);
        try {
          a.source = JSON.stringify(JSON.parse(text));
        } catch {
          // Not valid JSON: ship it as it is.
        }
      }
    },
  };
}

// The app reads ../data/quant_firms.json directly, so the dev server must be allowed to serve the repo root.
export default defineConfig({
  base: './',
  plugins: [react(), minifyJsonAssets()],
  worker: { format: 'es' },
  server: { fs: { allow: [fileURLToPath(new URL('..', import.meta.url))] } },
});
