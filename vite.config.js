import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// apne GitHub repo ka naam "language-translator" hai to wahi likho
export default defineConfig({
  plugins: [react()],
  base: '/language-translator/',
})
