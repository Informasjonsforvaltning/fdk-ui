import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Rolldown drops the 'use client' directives declared on individual components when it bundles
 * them into one file, and minification would strip a directive added any earlier. Prepend one
 * directive to each JS bundle so a server component can import the package.
 */
const useClientBanner = (): Plugin => ({
  name: 'use-client-banner',
  apply: 'build',
  generateBundle(_options, bundle) {
    for (const output of Object.values(bundle)) {
      if (output.type !== 'chunk' || output.code.startsWith("'use client'")) continue;

      output.code = `'use client';\n${output.code}`;
      if (output.map) output.map.mappings = `;${output.map.mappings}`;

      const sourcemap = bundle[`${output.fileName}.map`];
      if (sourcemap?.type === 'asset' && typeof sourcemap.source === 'string') {
        const map: { mappings: string } = JSON.parse(sourcemap.source);
        map.mappings = `;${map.mappings}`;
        sourcemap.source = JSON.stringify(map);
      }
    }
  },
});

export default defineConfig({
  plugins: [
    react(),
    useClientBanner()
  ],
  css: {
    modules: {
      localsConvention: 'camelCase'
    }
  },
  build: {
    lib: {
      entry: 'src/index.ts',
      name: 'FellesDatakatalogUI',
      formats: ['es', 'cjs'],
      fileName: (format) => (format === 'cjs' ? 'shared-ui.cjs' : `shared-ui.${format}.js`)
    },
    rolldownOptions: {
      external: [
        'react',
        'react-dom',
        'classnames',
        'react/jsx-runtime',
        'react/jsx-dev-runtime',
        /^@digdir\/designsystemet-react(\/.*)?$/,
        'react-markdown',
        'remark-gfm',
        'remark-parse',
        'unified',
        /^react-syntax-highlighter(\/.*)?$/
      ],
      output: {
        // No UMD globals needed when emitting CJS/ESM only
        assetFileNames: (assetInfo) => {
          if (assetInfo.name?.endsWith('.css')) {
            return 'styles.css';
          }
          return assetInfo.name || 'asset';
        }
      }
    },
    sourcemap: true,
    minify: 'terser'
  }
});