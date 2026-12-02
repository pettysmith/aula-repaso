import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'
import path from 'node:path'

// Zwei Ziele aus demselben Code:
// - `npm run build`        → dist/ (daraus macht scripts/to-artifact.mjs die claude.ai-Seite)
// - `npm run build:pages`  → docs/ (eigenständige Webapp für GitHub Pages, installierbar und offline)
export default defineConfig(({ mode }) => ({
  base: './',
  plugins: [react(), tailwindcss(), viteSingleFile()],
  resolve: { alias: { '@': path.resolve(__dirname, 'src') } },
  build: mode === 'pages' ? { outDir: 'docs', emptyOutDir: true } : {},
}))
