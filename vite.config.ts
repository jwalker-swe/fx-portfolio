import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Absolute base path — this project is deployed to a domain root on Vercel
// and uses client-side routing (react-router), so relative asset paths
// would break on nested routes like /motion/nami-matcha.
export default defineConfig({
  base: '/',
  plugins: [react()],
})
