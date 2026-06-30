import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/elite/',
  plugins: [react()],
  environments: {
    client: {
      optimizeDeps: {
        esbuildOptions: {
          loader: { '.js': 'jsx' }
        }
      }
    }
  },
  esbuild: {
    loader: 'jsx',
    include: /src\/.*\.js$/,
  },
  optimizeDeps: {
    esbuildOptions: {
      loader: { '.js': 'jsx' }
    }
  }
})