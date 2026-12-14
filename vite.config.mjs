import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Migrated from Create React App (react-scripts), which is deprecated.
// - JSX lives in .js files, so tell esbuild/plugin-react to treat .js as JSX.
// - Build to ./build so the existing Express server (server/server.js) keeps working.
export default defineConfig({
  plugins: [react({ include: /\.(jsx?|tsx?)$/ })],
  build: {
    outDir: 'build',
  },
  server: {
    port: 3000,
    open: true,
  },
  esbuild: {
    loader: 'jsx',
    include: /src\/.*\.jsx?$/,
    exclude: [],
  },
  optimizeDeps: {
    esbuildOptions: {
      loader: { '.js': 'jsx' },
    },
  },
});
