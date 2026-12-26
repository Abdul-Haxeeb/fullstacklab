import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/products': 'http://127.0.0.1:3000',
      '/cart': 'http://127.0.0.1:3000',
      '/auth': 'http://127.0.0.1:3000'
    }
  },
  build: {
    rolldownOptions: {
      input: ['index.html', 'login.html']
    }
  }
})
