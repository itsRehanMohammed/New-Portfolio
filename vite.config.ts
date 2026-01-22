import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    ViteImageOptimizer({
      // Optimize PNG images
      png: {
        quality: 85, // 0-100
      },
      // Optimize JPEG images
      jpeg: {
        quality: 85, // 0-100
      },
      jpg: {
        quality: 85, // 0-100
      },
      // Optimize WebP images (optional, for future use)
      webp: {
        quality: 85,
      },
    }),
  ],
})
