import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// GitHub Pages serves this project site from /for-ammu/; local dev stays at /.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/for-ammu/' : '/',
  plugins: [react()],
}))
