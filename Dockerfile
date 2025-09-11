FROM node:22-alpine

WORKDIR /app

COPY package.json package-lock.json* yarn.lock* ./
RUN npm ci

COPY . .

EXPOSE 3000
