import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/Personal-Website/',
  plugins: [react()],
  server: {
    open: true, // Automatically opens default browser on server start
  },
})