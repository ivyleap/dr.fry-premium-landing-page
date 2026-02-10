import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  define: {
    // Expose process.env.API_KEY safely if needed, though usually handled by .env files in Vite
    'process.env.API_KEY': JSON.stringify(process.env.API_KEY)
  }
});