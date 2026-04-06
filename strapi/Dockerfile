# Build stage
FROM node:22-alpine AS build

# Install build dependencies
RUN apk update && apk add --no-cache build-base gcc autoconf automake zlib-dev libpng-dev libjpeg-turbo-dev vips-dev python3

# Set environment
ENV NODE_ENV=production

# Set working directory
WORKDIR /opt/

# Copy package files
COPY --chown=node:node package.json package-lock.json ./

# Install dependencies
RUN npm install --platform=linuxmusl --arch=x64 sharp
RUN npm ci --only=production

# Add node_modules to PATH
ENV PATH=/opt/node_modules/.bin:$PATH

# Build application
WORKDIR /opt/app
COPY --chown=node:node . .
RUN npm run build

# Final stage
FROM node:22-alpine

# Install runtime dependencies
RUN apk add --no-cache vips-dev

# Set environment
ENV NODE_ENV=production
ENV PATH=/opt/node_modules/.bin:$PATH

# Copy built application
WORKDIR /opt/
COPY --from=build /opt/node_modules ./node_modules

WORKDIR /opt/app
COPY --from=build /opt/app ./

# Switch to non-root user
USER node

# Expose port
EXPOSE 1337

# Start application
CMD ["npm", "run", "start"]