import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
export default defineConfig(({ mode }) => ({
  base: './',
  plugins: [react()],
  build: mode === 'portable' ? {
    modulePreload: false,
    rollupOptions: { output: { inlineDynamicImports: true } },
  } : undefined,
}))
