import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/',
  // Navigation uses fragments, so unmatched paths should return 404.
  appType: 'mpa',
  plugins: [react(), tailwindcss()],
  server: {
    fs: { deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/references/**'] },
  },
  preview: {
    host: '127.0.0.1',
  },
})
