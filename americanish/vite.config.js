import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base so the build works from any static host or subfolder.
export default defineConfig({
  plugins: [react()],
  base: './',
  // three.js is loaded lazily, only on pages with a 3D view
  build: { chunkSizeWarningLimit: 1300 },
  // the shop API (server/) runs on :8787 in development
  server: { proxy: { '/api': 'http://localhost:8787' } },
  preview: { proxy: { '/api': 'http://localhost:8787' } },
})
