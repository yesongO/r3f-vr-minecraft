import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import basicSsl from '@vitejs/plugin-basic-ssl' // 1. ssl 플러그인 import

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), basicSsl()], // 2. ssl 플러그인 추가
})
