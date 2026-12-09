import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// React 플러그인은 JSX를 변환한다. server.proxy는 Vite 개발 서버에 적용된다.
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // 브라우저의 같은 주소로 들어온 API 요청을 로컬 Spring Boot에 전달한다. API 포트를 바꿀 때 환경 변수로 대상을 지정한다.
      '/api': process.env.READYMI_API_ORIGIN ?? 'http://127.0.0.1:8080',
    },
  },
})
