import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
        secure: false,
        configure: (proxy) => {
          proxy.on('error', (err) => {
            console.warn('⚠️ [Vite Proxy] Backend unreachable:', err.message);
          });
          proxy.on('proxyReq', (_proxyReq, req) => {
            console.log(`→ [Proxy] ${req.method} ${req.url}`);
          });
        },
      },
      '/public': {
        target: 'http://localhost:5000',
        changeOrigin: true,
        secure: false,
      }
    }
  }
})
