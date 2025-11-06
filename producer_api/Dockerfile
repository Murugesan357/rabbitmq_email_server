# Use Node 18 Alpine
FROM node:18-alpine

WORKDIR /app

# Copy package files first and install dependencies
COPY package*.json ./

RUN npm ci --only=production && npm cache clean --force

# Copy rest of the code
COPY . .

# Expose the port your API runs on
EXPOSE 4000

# Start the server
CMD ["npm", "start"]
