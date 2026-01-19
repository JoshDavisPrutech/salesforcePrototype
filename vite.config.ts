import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@prototypes': path.resolve(__dirname, './prototypes'),
    },
  },
  server: {
    watch: {
      // Watch prototype JSON files for hot reload
      ignored: ['!**/prototypes/**'],
    },
  },
})
