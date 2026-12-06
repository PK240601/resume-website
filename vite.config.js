import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Served at https://pk240601.github.io/resume-website/
export default defineConfig({
  base: '/resume-website/',
  plugins: [react(), tailwindcss()],
})
