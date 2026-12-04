import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

import { cloudflare } from "@cloudflare/vite-plugin";

export default defineConfig({
  plugins: [react(), cloudflare()],
  server: {
    host: '0.0.0.0',
    port: 5173,

    allowedHosts: [
      'https://forzasoftwarehouse.com/'
    ],

    proxy: {
      '/api': {
        target: 'http://localhost:9821',
        changeOrigin: true,
      },
      '/uploads': {
        target: 'http://localhost:9821',
        changeOrigin: true,
      },
    },
  },
})