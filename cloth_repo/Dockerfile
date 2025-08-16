# Step 1: Build Stage
FROM node:18-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

# Step 2: Production Stage (Serve with Nginx)
FROM nginx:alpine

# Copy build files from builder
COPY --from=builder /app/dist /usr/share/nginx/html

# Copy default nginx config
COPY --from=builder /app/nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
