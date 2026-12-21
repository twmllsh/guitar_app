# Stage 1: Build
FROM node:22-alpine AS builder

WORKDIR /app

# Install dependencies
COPY package.json package-lock.json* ./
RUN npm install

# Build source
COPY . .
RUN npm run build

# Stage 2: Serve static assets + lightweight JSON API
FROM node:22-alpine

WORKDIR /app

# Copy built assets and server
COPY --from=builder /app/dist ./dist
COPY server/index.js ./server/index.js

ENV PORT=80
ENV DATA_DIR=/data
VOLUME ["/data"]

EXPOSE 80
CMD ["node", "server/index.js"]
