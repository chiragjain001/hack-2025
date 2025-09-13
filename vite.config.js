import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react({ include: /\.(js|jsx)$/ }), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        api: 'modern-compiler',
        includePaths: [
          path.resolve(__dirname, './src/Components/landing/assets/scss'),
          path.resolve(__dirname, './src/Components/landing/assets/scss/core'),
          path.resolve(__dirname, './src/Components/landing/assets/scss/settings'),
          path.resolve(__dirname, './src/Components/landing/assets/scss/theme')
        ]
      }
    }
  }
})
