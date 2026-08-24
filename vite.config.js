import { defineConfig } from 'vite'
import { resolve } from 'node:path'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [tailwindcss()],
  build: {
    assetsInlineLimit: 2048,
    rollupOptions: {
      input: {
        home: resolve(__dirname, 'index.html'),
        suporte: resolve(__dirname, 'suporte/index.html'),
        privacidade: resolve(__dirname, 'politica-de-privacidade/index.html'),
      },
    },
  },
})
