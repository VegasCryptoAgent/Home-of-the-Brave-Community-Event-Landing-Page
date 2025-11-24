import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, (process as any).cwd(), '');
  return {
    plugins: [react()],
    define: {
      // Correctly map the environment variable for use in the frontend code
      // Ensure you set 'API_KEY' in your Vercel Project Settings
      'process.env.API_KEY': JSON.stringify(env.API_KEY || "")
    }
  };
});