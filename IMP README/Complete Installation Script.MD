#!/bin/bash

echo "🚀 Interview.AI - Complete Setup Script"
echo "========================================"

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check Node.js
echo -e "${YELLOW}Checking Node.js installation...${NC}"
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js is not installed. Please install Node.js >= 18.0.0${NC}"
    exit 1
fi
echo -e "${GREEN}✓ Node.js $(node -v) found${NC}"

# Check MongoDB
echo -e "${YELLOW}Checking MongoDB...${NC}"
if ! command -v mongod &> /dev/null; then
    echo -e "${YELLOW}⚠️  MongoDB not found locally. Make sure MongoDB Atlas or local instance is running.${NC}"
else
    echo -e "${GREEN}✓ MongoDB found${NC}"
fi

# Setup Backend
echo ""
echo -e "${YELLOW}Setting up Backend...${NC}"
cd server

if [ ! -f ".env" ]; then
    echo "Creating .env file from .env.example..."
    cp .env.example .env
    echo -e "${GREEN}✓ .env created. Please edit it with your credentials.${NC}"
fi

echo "Installing backend dependencies..."
npm install

echo -e "${GREEN}✓ Backend setup complete${NC}"

# Setup Frontend
cd ..
echo ""
echo -e "${YELLOW}Setting up Frontend...${NC}"
cd client

if [ ! -f ".env" ]; then
    echo "Creating .env file from .env.example..."
    cp .env.example .env
    echo -e "${GREEN}✓ .env created${NC}"
fi

echo "Installing frontend dependencies..."
npm install

echo -e "${GREEN}✓ Frontend setup complete${NC}"

# Final instructions
echo ""
echo -e "${GREEN}========================================"
echo "✅ Setup Complete!"
echo "========================================${NC}"
echo ""
echo -e "${YELLOW}Next steps:${NC}"
echo "1. Edit server/.env with your MongoDB URI and Gemini API key"
echo "2. Edit client/.env with your API URL"
echo "3. Start the backend: cd server && npm run dev"
echo "4. Start the frontend: cd client && npm run dev"
echo ""
echo -e "${YELLOW}URLs:${NC}"
echo "Backend:  http://localhost:5000"
echo "Frontend: http://localhost:5173"
echo ""
echo -e "${GREEN}Happy coding! 🚀${NC}"