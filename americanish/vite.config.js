import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base so the build works from any static host or subfolder.
export default defineConfig({
  plugins: [react()],
  base: './',
  // three.js is loaded lazily, only on pages with a 3D view
  build: { chunkSizeWarningLimit: 1300 },
})
