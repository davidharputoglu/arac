# syntax=docker/dockerfile:1
# Version web d'Araç servie par Nginx.
#   docker build -t arac-web .
#   docker run -d --name arac -p 8080:80 arac-web

FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
RUN npm run build:web

FROM nginx:1.27-alpine
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist-web /usr/share/nginx/html
EXPOSE 80
