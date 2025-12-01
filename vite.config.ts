import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Use '.' as current working directory to avoid 'process.cwd()' type issues if Node types are missing
  const env = loadEnv(mode, '.', '');
  return {
    plugins: [react()],
    base: '/Inf-03/',
    define: {
      'process.env.API_KEY': JSON.stringify(env.API_KEY || env.VITE_API_KEY)
    },
    envPrefix: 'VITE_',
  }
})