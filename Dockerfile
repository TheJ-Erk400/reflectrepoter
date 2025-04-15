
# Build stage
FROM node:20-alpine as build

WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine

# Copy built assets
COPY --from=build /app/dist /usr/share/nginx/html

# Copy nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Add security headers
RUN echo 'add_header X-Frame-Options "SAMEORIGIN";' >> /etc/nginx/conf.d/default.conf
RUN echo 'add_header X-Content-Type-Options "nosniff";' >> /etc/nginx/conf.d/default.conf
RUN echo 'add_header X-XSS-Protection "1; mode=block";' >> /etc/nginx/conf.d/default.conf
RUN echo 'add_header Content-Security-Policy "default-src '\''self'\''; script-src '\''self'\'' https://cdn.gpteng.co '\''unsafe-inline'\''; style-src '\''self'\'' '\''unsafe-inline'\''; img-src '\''self'\'' data: https:; font-src '\''self'\'' data:;" always;' >> /etc/nginx/conf.d/default.conf

# Enable compression
RUN echo 'gzip on;' >> /etc/nginx/conf.d/default.conf
RUN echo 'gzip_vary on;' >> /etc/nginx/conf.d/default.conf
RUN echo 'gzip_min_length 10240;' >> /etc/nginx/conf.d/default.conf
RUN echo 'gzip_types text/plain text/css text/xml text/javascript application/javascript application/json application/xml;' >> /etc/nginx/conf.d/default.conf

# Create a simple health check endpoint
RUN echo 'location /health { return 200 "Healthy"; }' >> /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
