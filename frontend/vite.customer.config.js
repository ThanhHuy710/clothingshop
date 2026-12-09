import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const frontendRoot = path.dirname(fileURLToPath(import.meta.url))
const customerRoot = path.join(frontendRoot, 'customer')

export default defineConfig({
  root: customerRoot,
  publicDir: path.join(frontendRoot, 'public'),
  plugins: [react()],
  server: {
    port: 5173,
    fs: {
      allow: [frontendRoot],
    },
  },
  build: {
    outDir: path.join(frontendRoot, 'dist', 'customer'),
    emptyOutDir: true,
  },
})
