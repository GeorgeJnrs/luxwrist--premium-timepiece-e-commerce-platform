#!/bin/bash

# LuxWrist Quick Start Script
# This script starts both backend and frontend servers

set -e

echo "🚀 LuxWrist E-Commerce Website - Quick Start"
echo "=============================================="
echo ""

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js v16+ first."
    exit 1
fi

echo -e "${GREEN}✓ Node.js found: $(node -v)${NC}"

# Install backend dependencies if needed
echo ""
echo -e "${BLUE}📦 Installing backend dependencies...${NC}"
cd backend
if [ ! -d "node_modules" ]; then
    npm install --quiet
    echo -e "${GREEN}✓ Backend dependencies installed${NC}"
else
    echo -e "${GREEN}✓ Backend dependencies already installed${NC}"
fi

cd ..

# Create .env file if it doesn't exist
if [ ! -f "backend/.env" ]; then
    echo -e "${YELLOW}ℹ Creating .env file from template...${NC}"
    cp backend/.env.example backend/.env
    echo -e "${GREEN}✓ .env file created${NC}"
fi

echo ""
echo -e "${GREEN}=============================================="
echo "✨ Starting LuxWrist Services..."
echo "===============================================${NC}"
echo ""

# Start backend in background
echo -e "${BLUE}Starting Backend Server...${NC}"
cd backend
npm start &
BACKEND_PID=$!
cd ..

# Give backend time to initialize
sleep 3

# Check if backend is running
if ! kill -0 $BACKEND_PID 2>/dev/null; then
    echo -e "${YELLOW}❌ Backend failed to start${NC}"
    exit 1
fi

echo -e "${GREEN}✓ Backend running on http://localhost:3000${NC}"

# Start frontend server
echo ""
echo -e "${BLUE}Starting Frontend Server...${NC}"

# Check if http-server is installed globally
if command -v http-server &> /dev/null; then
    echo -e "${GREEN}✓ Using http-server${NC}"
    http-server -p 5173 -a localhost &
    FRONTEND_PID=$!
else
    # Fallback to Python if available
    if command -v python3 &> /dev/null; then
        echo -e "${GREEN}✓ Using Python http.server${NC}"
        python3 -m http.server 5173 &
        FRONTEND_PID=$!
    elif command -v python &> /dev/null; then
        echo -e "${GREEN}✓ Using Python http.server${NC}"
        python -m http.server 5173 &
        FRONTEND_PID=$!
    else
        echo -e "${YELLOW}⚠️  Neither http-server nor Python found${NC}"
        echo "Please manually start a web server for frontend in /workspace"
        echo "Example: http-server -p 5173"
    fi
fi

sleep 2

echo -e "${GREEN}✓ Frontend running on http://localhost:5173${NC}"

echo ""
echo -e "${GREEN}=============================================="
echo "🎉 LuxWrist is ready!"
echo "===============================================${NC}"
echo ""
echo -e "${BLUE}Access the website:${NC}"
echo "  📍 Frontend: ${GREEN}http://localhost:5173${NC}"
echo "  📍 Backend API: ${GREEN}http://localhost:3000/api/health${NC}"
echo ""
echo -e "${BLUE}Features:${NC}"
echo "  ✓ Browse luxury watches"
echo "  ✓ Add items to shopping cart"
echo "  ✓ Submit contact form"
echo "  ✓ Subscribe to newsletter"
echo ""
echo -e "${YELLOW}To stop the servers, press Ctrl+C${NC}"
echo ""

# Handle Ctrl+C to cleanup
trap cleanup EXIT

cleanup() {
    echo ""
    echo -e "${YELLOW}Shutting down services...${NC}"
    kill $BACKEND_PID 2>/dev/null || true
    kill $FRONTEND_PID 2>/dev/null || true
    echo -e "${GREEN}✓ Services stopped${NC}"
}

# Keep script running
wait