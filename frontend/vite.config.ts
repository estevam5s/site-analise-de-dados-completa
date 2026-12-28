import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  
  // Configurações de build para produção
  build: {
    target: 'es2015',
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    minify: 'esbuild',
    chunkSizeWarningLimit: 1000
    // Sem manualChunks: a divisão antiga criava um ciclo entre os arquivos e a página abria em branco.
  },
  
  // Configurar polyfills para Node.js modules
  define: {
    global: 'globalThis',
  },
  
  resolve: {
    alias: {
      buffer: 'buffer',
      process: 'process/browser',
      util: 'util',
    },
  },
  
  // Servidor de desenvolvimento
  server: {
    port: 5173,
    host: true,
    strictPort: false,
    proxy: {
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true
      }
    }
  },
  
  // Preview para produção local
  preview: {
    port: 4173,
    host: true
  },
  
  // Configurações de base para deploy
  base: '/',
  
  // Otimizações de performance
  optimizeDeps: {
    include: ['react', 'react-dom', '@mui/material', '@mui/icons-material', 'buffer', 'process']
  }
})
