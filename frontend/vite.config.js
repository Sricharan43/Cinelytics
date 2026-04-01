import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  preview: {
    host: true,
    port: Number(process.env.PORT) || 4173,
    allowedHosts: [
      'cinelytics.onrender.com', // your Render URL
      '.onrender.com',           // allow any Render subdomain
    ],
  },
})