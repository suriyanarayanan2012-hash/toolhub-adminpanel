FROM node:20-alpine AS build
WORKDIR /workspace
COPY package*.json ./
COPY apps/frontend/package.json ./apps/frontend/package.json
COPY apps/backend/package.json ./apps/backend/package.json
COPY apps/admin/package.json ./apps/admin/package.json
COPY packages/shared/package.json ./packages/shared/package.json
ARG VITE_API_BASE_URL=http://localhost:5000/api/v1
ARG VITE_PUBLIC_SITE_URL=http://localhost:8080
ENV VITE_API_BASE_URL=$VITE_API_BASE_URL VITE_PUBLIC_SITE_URL=$VITE_PUBLIC_SITE_URL
RUN npm ci
COPY . .
RUN npm run build -w @dailytools/admin
FROM nginx:1.27-alpine
COPY --from=build /workspace/apps/admin/dist /usr/share/nginx/html
COPY infrastructure/nginx/admin.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
