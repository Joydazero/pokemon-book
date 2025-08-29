// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  resolve: {
    dedupe: ['react', 'react-dom'],   // ✅ 다른 경로의 react를 하나로 강제
    // alias에서 preact/compat 등으로 바꿔치기 했다면 제거하세요.
  },
  optimizeDeps: {
    include: ['react', 'react-dom', 'react-redux'], // (선택) 사전 번들 고정
  },
})
