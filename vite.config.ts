import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, (process as any).cwd(), '');
  return {
    plugins: [react()],
    define: {
      // Polyfill process.env.API_KEY for the frontend code
      // Uses the provided key as a default fallback so it works immediately on Vercel
      'process.env.API_KEY': JSON.stringify(env.API_KEY || "AIzaSyCI8czCmyMicSumaV3QIyacYbrtzoD7E6M")
    }
  };
});