import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath } from 'url'

const __dirname = fileURLToPath(new URL('.', import.meta.url))

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': new URL('./src', import.meta.url).pathname,
    },
  },
  server: {
    port: 5173,
    host: true,
    proxy: {
      '/api': {
        target: 'http://nginx:80',
        changeOrigin: true,
      },
      '/reverb': {
        target: 'http://reverb:8080',
        changeOrigin: true,
        ws: true,
      },
      '/socket.io': {
        target: 'http://reverb:8080',
        changeOrigin: true,
        ws: true,
      },
    },
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
    rollupOptions: {
      output: {
        manualChunks: (id) => {
          if (id.includes('vue') || id.includes('vue-router') || id.includes('pinia') || id.includes('axios')) {
            return 'vendor'
          }
          if (id.includes('@headlessui') || id.includes('@heroicons')) {
            return 'ui'
          }
        },
      },
    },
  },
})
