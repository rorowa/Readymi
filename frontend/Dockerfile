# 빌드 단계에서 Node.js로 의존성을 설치하고 브라우저에 전달할 정적 파일을 만든다.
FROM node:24-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
# 잠금 파일에 기록된 버전으로 설치해 빌드마다 같은 의존성을 사용한다.
RUN npm ci
COPY index.html vite.config.js ./
COPY src/ src/
RUN npm run build

# 실행 단계에서는 Nginx로 정적 파일을 제공하고 API 요청을 프록시한다.
FROM nginx:1.28-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist/ /usr/share/nginx/html/
