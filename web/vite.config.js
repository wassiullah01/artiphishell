import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/artiphishell/',    // GitHub Pages deployment with custom domain
  // base: '/', // Use root base path for Surge deployment with custom domain
})
