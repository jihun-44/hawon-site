import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // 상대 경로: GitHub Pages(/hawon-site/)와 Vercel(/) 어디에 올려도 동작
  base: './',
  plugins: [react()],
  // red.html: 빨간 버전 (링크 미리보기 사진도 빨강)
  build: { rollupOptions: { input: { main: 'index.html', red: 'red.html' } } },
})
