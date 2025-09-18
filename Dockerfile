# Use build argument to determine target
ARG NODE_ENV=production

# Development stage
FROM node:18-alpine AS development

WORKDIR /app

# Install turbo globally
RUN npm install -g turbo

# Copy package files first for better caching
COPY package*.json ./
COPY turbo.json ./

# Copy workspace package files
COPY apps/game/package*.json ./apps/game/
COPY packages/game-logic/package*.json ./packages/game-logic/

# Install all dependencies (including dev dependencies)
RUN npm install

# Copy source code
COPY . .

EXPOSE 3000

# Start development server
CMD ["npm", "run", "dev"]

# Production build stage
FROM node:18-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./
COPY turbo.json ./
COPY apps/game/package*.json ./apps/game/
COPY packages/game-logic/package*.json ./packages/game-logic/

# Install dependencies
RUN npm install

# Copy source code
COPY . .

# Build the application
RUN npm run build

# Production runtime stage
FROM nginx:alpine AS production

# Copy built files to nginx
COPY --from=builder /app/apps/game/dist /usr/share/nginx/html

# Copy custom nginx config
COPY <<EOF /etc/nginx/conf.d/default.conf
server {
    listen 3000;
    server_name localhost;
    
    location / {
        root /usr/share/nginx/html;
        index index.html;
        try_files \$uri \$uri/ /index.html;
    }
    
    # Enable gzip compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml;
}
EOF

EXPOSE 3000

CMD ["nginx", "-g", "daemon off;"]

# Default stage based on NODE_ENV
FROM ${NODE_ENV} AS final


    