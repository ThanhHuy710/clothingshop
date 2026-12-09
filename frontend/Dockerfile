# ==============================================================================
# Frontend Dockerfile for Render Web Service or Docker Container
# ==============================================================================

# ------------------------------------------------------------------------------
# Stage 1: Build React/Vite SPA
# ------------------------------------------------------------------------------
FROM node:20-alpine AS builder
WORKDIR /app

# Install dependencies (cached if package files don't change)
COPY package*.json ./
RUN npm ci || npm install

# Copy source code
COPY . .

# Pass Customer data source/API URL at build time.
ARG VITE_DATA_SOURCE=mock
ARG VITE_API_BASE_URL
ENV VITE_DATA_SOURCE=${VITE_DATA_SOURCE}
ENV VITE_API_BASE_URL=${VITE_API_BASE_URL}

# Build production bundle to /app/dist
RUN npm run build:customer

# ------------------------------------------------------------------------------
# Stage 2: Serve with lightweight Nginx Alpine
# ------------------------------------------------------------------------------
FROM nginx:alpine
WORKDIR /usr/share/nginx/html

# Clean default nginx files
RUN rm -rf ./*

# Copy built frontend assets
COPY --from=builder /app/dist/customer .

# Copy nginx template (Render assigns dynamic PORT, nginx will substitute it via envsubst)
COPY nginx.conf /etc/nginx/templates/default.conf.template

# Default port 80 (Render overrides PORT automatically)
ENV PORT=80
EXPOSE ${PORT}

CMD ["nginx", "-g", "daemon off;"]
