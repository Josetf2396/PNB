import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Relative asset paths, because GitHub Pages serves the site from /PNB/.
  base: './',
  plugins: [react()],
})
