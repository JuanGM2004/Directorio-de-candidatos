import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // El proxy evita configurar CORS en desarrollo.
  server: { proxy: { '/candidates': 'http://localhost:3000' } },
});
