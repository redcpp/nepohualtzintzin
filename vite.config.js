import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Relative base so the build works under GitHub Pages subpaths.
export default defineConfig({
  base: './',
  plugins: [vue()]
})
