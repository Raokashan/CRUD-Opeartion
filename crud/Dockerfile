# Node 20 base image
FROM node:20

# Working directory
WORKDIR /usr/src/app

# Copy package.json first (dependencies)
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy rest of the project
COPY . .

# Expose port
EXPOSE 3000

# Start Fastify
CMD ["node", "fastify.js"]
