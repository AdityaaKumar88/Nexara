import { resolve } from 'path'
import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        platform: resolve(__dirname, 'platform.html'),
        intelligence: resolve(__dirname, 'intelligence.html'),
        compliance: resolve(__dirname, 'compliance.html'),
        enterprise: resolve(__dirname, 'enterprise.html'),
        requestAccess: resolve(__dirname, 'request-access.html'),
      },
    },
  },
})
