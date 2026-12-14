import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages build sets VITE_BASE=/uw-health-hub/. Everything else uses "/".
export default defineConfig({
  base: process.env.VITE_BASE ?? '/',
  plugins: [react()],
})
