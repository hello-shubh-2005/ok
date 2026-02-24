version: '3.8'

services:
  # MongoDB Database
  mongodb:
    image: mongo:latest
    container_name: interview-ai-db
    environment:
      MONGO_INITDB_ROOT_USERNAME: admin
      MONGO_INITDB_ROOT_PASSWORD: password
    ports:
      - '27017:27017'
    volumes:
      - mongodb_data:/data/db
    networks:
      - interview-ai-network

  # Backend Server
  backend:
    build:
      context: ./server
      dockerfile: Dockerfile
    container_name: interview-ai-server
    ports:
      - '5000:5000'
    environment:
      NODE_ENV: development
      MONGODB_URI: mongodb://admin:password@mongodb:27017/interview-ai
      JWT_SECRET: your-secret-key
      GEMINI_API_KEY: ${GEMINI_API_KEY}
      FRONTEND_URL: http://localhost:5173
    depends_on:
      - mongodb
    networks:
      - interview-ai-network
    volumes:
      - ./server/src:/app/src

  # Frontend Application
  frontend:
    build:
      context: ./client
      dockerfile: Dockerfile
    container_name: interview-ai-client
    ports:
      - '5173:5173'
    environment:
      VITE_API_BASE_URL: http://localhost:5000/api
    depends_on:
      - backend
    networks:
      - interview-ai-network
    volumes:
      - ./client/src:/app/src

volumes:
  mongodb_data:

networks:
  interview-ai-network:
    driver: bridge