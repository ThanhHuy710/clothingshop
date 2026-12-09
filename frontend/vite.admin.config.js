import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const frontendRoot = path.dirname(fileURLToPath(import.meta.url))
const adminRoot = path.join(frontendRoot, 'admin')

export default defineConfig({
  root: adminRoot,
  publicDir: path.join(frontendRoot, 'public'),
  plugins: [react()],
  server: {
    port: 5174,
    fs: {
      allow: [frontendRoot],
    },
  },
  build: {
    outDir: path.join(frontendRoot, 'dist', 'admin'),
    emptyOutDir: true,
  },
})
