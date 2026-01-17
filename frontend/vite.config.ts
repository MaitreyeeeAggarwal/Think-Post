import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: true,
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    // Optimize for Adobe Express iframe embedding
    rollupOptions: {
      output: {
        format: 'es',
      },
    },
  },
  // Define environment variables for build
  define: {
    // Vite replaces these at build time
    'import.meta.env.VITE_API_URL': JSON.stringify(process.env.VITE_API_URL || 'http://localhost:3001'),
  },
});
