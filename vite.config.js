import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import compression from 'vite-plugin-compression'

export default defineConfig({
  plugins: [
    react(),
    // Brotli compression for production — modern hosts (Vercel, Netlify, Cloudflare) serve .br automatically
    compression({ algorithm: 'brotliCompress', ext: '.br' }),
    // Gzip fallback for older hosts
    compression({ algorithm: 'gzip', ext: '.gz' }),
  ],
  build: {
    rollupOptions: {
      output: {
        // Split React and router into separate vendor chunks — enables long-term browser caching
        manualChunks: {
          'vendor-react': ['react', 'react-dom'],
          'vendor-router': ['react-router-dom'],
        },
      },
    },
    // Inline assets smaller than 4KB (icons, tiny images) directly into JS to save round trips
    assetsInlineLimit: 4096,
    chunkSizeWarningLimit: 300,
  },
  resolve: {
    alias: {
      '@': '/src',
    },
  },
})
