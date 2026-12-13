import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';
// Offline demo backup: JS and CSS inlined into index.html so it opens from disk (file://).
export default defineConfig({ base: './', plugins: [react(), viteSingleFile({ removeViteModuleLoader: true })], build: { outDir: 'dist-offline', assetsInlineLimit: 100000000 } });
