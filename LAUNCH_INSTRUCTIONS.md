# LuxWrist Launch Instructions

Complete step-by-step guide for setting up, configuring, and deploying the LuxWrist e-commerce website.

## 📋 Table of Contents

1. [System Requirements](#system-requirements)
2. [Quick Start](#quick-start)
3. [Detailed Setup](#detailed-setup)
4. [Running the Application](#running-the-application)
5. [Database Management](#database-management)
6. [Verification Checklist](#verification-checklist)
7. [Production Deployment](#production-deployment)
8. [Docker Deployment](#docker-deployment)
9. [Troubleshooting](#troubleshooting)

## 💻 System Requirements

### Minimum Requirements
- OS: Windows 10, macOS 10.14+, Ubuntu 18.04+
- RAM: 2GB
- Disk Space: 500MB
- Internet: For downloading dependencies and external assets

### Software Requirements
- Node.js v14.0.0 or higher
- npm v6.0.0 or higher
- Python 3.x (optional, for serving frontend)
- Git (optional, for cloning)

### Verify Installation

```bash
# Check Node.js version (should be 14.0.0 or higher)
node --version
# Output: v16.x.x or higher

# Check npm version (should be 6.0.0 or higher)
npm --version
# Output: 6.x.x or higher

# Check Python version (optional)
python --version
# Output: Python 3.x.x
```

## 🚀 Quick Start (5 minutes)

If you have all prerequisites installed, follow these commands:

```bash
# Step 1: Navigate to project directory
cd /workspace

# Step 2: Install backend dependencies
cd backend
npm install
cd ..

# Step 3: Start backend server (Terminal 1)
cd backend
npm start

# Step 4: Serve frontend (Terminal 2)
python -m http.server 8000

# Step 5: Open browser
# Visit http://localhost:8000
```

## 📚 Detailed Setup

### Step 1: Verify Project Structure

```bash
# Navigate to workspace
cd /workspace

# List all files
ls -la

# Expected output should include:
# index.html       - Main HTML file
# styles.css       - CSS styling
# script.js        - Frontend JavaScript
# backend/         - Backend directory
# .env             - Environment variables
# README.md        - Documentation
```

### Step 2: Verify Node.js Installation

```bash
# Check Node.js
node --version

# If not installed, download from https://nodejs.org/
# Recommended: LTS version (v16+)

# Verify npm
npm --version
```

### Step 3: Install Backend Dependencies

```bash
# Navigate to backend directory
cd /workspace/backend

# Install dependencies (creates node_modules folder ~200MB)
npm install

# Verify installation
npm list

# Should show:
# luxwrist-backend@1.0.0
# ├── body-parser@1.20.2
# ├── cors@2.8.5
# ├── dotenv@16.0.3
# ├── express@4.18.2
# └── sqlite3@5.1.6

# Return to root directory
cd ..
```

### Step 4: Configure Environment Variables

#### Backend Configuration (.env)

```bash
# File: /workspace/backend/.env

# Port for backend server
PORT=3000

# Node environment
NODE_ENV=development

# Database file path
DB_PATH=./database.db
```

#### Frontend Configuration (.env)

```bash
# File: /workspace/.env

# API URL for backend
VITE_API_URL=http://localhost:3000
```

### Step 5: Verify Files and Permissions

```bash
# Check if all files are readable and writable
ls -la /workspace

# For Windows, ensure you have write permissions to /workspace/backend
```

## 🏃 Running the Application

### Option A: Frontend Only (Development)

Use this if you only need the frontend without backend persistence.

#### Using Python (Recommended for beginners)

```bash
# Navigate to project root
cd /workspace

# Start HTTP server
python -m http.server 8000

# Open browser
# http://localhost:8000
```

#### Using Node.js http-server

```bash
# Install globally (one-time)
npm install -g http-server

# Navigate to project
cd /workspace

# Start server
http-server -p 8000

# Open browser
# http://localhost:8000
```

#### Using VS Code Live Server

```bash
# In VS Code:
# 1. Install "Live Server" extension
# 2. Right-click index.html
# 3. Select "Open with Live Server"
# 4. Browser opens automatically
```

### Option B: Full Stack (Frontend + Backend)

This is the recommended setup for full functionality.

#### Step 1: Terminal 1 - Start Backend

```bash
# Navigate to backend
cd /workspace/backend

# Start server
npm start

# Expected output:
# Connected to SQLite database
# Products seeded successfully
# LuxWrist Backend Server running on http://localhost:3000
# API documentation available at http://localhost:3000/api/health

# Keep this terminal running
```

#### Step 2: Terminal 2 - Start Frontend

```bash
# In new terminal, navigate to project root
cd /workspace

# Option 1: Using Python
python -m http.server 8000

# Option 2: Using http-server
http-server -p 8000

# Open browser to http://localhost:8000
```

#### Step 3: Verify Connection

```bash
# In Terminal 3, test API
curl http://localhost:3000/api/health

# Expected response:
# {"status":"OK","message":"LuxWrist API is running"}
```

### Option C: Development with Auto-Reload

#### Using Nodemon (Backend)

```bash
# Install nodemon globally
npm install -g nodemon

# In backend directory
cd /workspace/backend

# Start with auto-reload
nodemon server.js

# Server automatically restarts on file changes
```

## 🗄️ Database Management

### Initialize Database

The database is automatically created on first run. However, you can manually initialize it:

```bash
# Database file location
/workspace/backend/database.db

# File size: ~50KB (after seeding)

# Database auto-creates on startup and seeds 5 products
```

### View Database (SQLite)

#### Using SQLite CLI

```bash
# Install SQLite (if needed)
# macOS: brew install sqlite3
# Ubuntu: sudo apt-get install sqlite3
# Windows: Download from https://www.sqlite.org/download.html

# Navigate to backend
cd /workspace/backend

# Open database
sqlite3 database.db

# View tables
.tables

# View products
SELECT * FROM products;

# Exit
.quit
```

#### Using SQLite Browser

1. Download DB Browser for SQLite from https://sqlitebrowser.org/
2. Open `/workspace/backend/database.db`
3. Browse tables and data visually

### Backup Database

```bash
# Create backup
cp /workspace/backend/database.db /workspace/backend/database.db.backup

# Restore from backup
cp /workspace/backend/database.db.backup /workspace/backend/database.db
```

### Reset Database

```bash
# Delete database to reset
rm /workspace/backend/database.db

# Restart backend server
# npm start

# Database will be recreated and seeded automatically
```

## ✅ Verification Checklist

After setup, verify everything works:

- [ ] Node.js installed (v14+)
- [ ] npm installed (v6+)
- [ ] Backend dependencies installed
- [ ] .env files configured correctly
- [ ] Backend server starts without errors
- [ ] Frontend loads in browser
- [ ] Products display correctly
- [ ] Shopping cart works (localStorage)
- [ ] Contact form validates
- [ ] Newsletter signup works
- [ ] API endpoints accessible
- [ ] Database contains 5 products
- [ ] No console errors in browser DevTools

### Manual Verification Commands

```bash
# 1. Check Node.js
node -v

# 2. Check npm
npm -v

# 3. Check project structure
ls /workspace
ls /workspace/backend

# 4. Check dependencies
cd /workspace/backend && npm list && cd ..

# 5. Test API endpoint
curl http://localhost:3000/api/health

# 6. Test products endpoint
curl http://localhost:3000/api/products

# 7. Check database
ls -lh /workspace/backend/database.db

# 8. Count products in database
sqlite3 /workspace/backend/database.db "SELECT COUNT(*) FROM products;"
```

## 🌐 Production Deployment

### Frontend Deployment (Vercel, Netlify, GitHub Pages)

#### Step 1: Prepare Files

```bash
# Create build directory
mkdir dist
cp index.html dist/
cp styles.css dist/
cp script.js dist/
```

#### Step 2: Deploy to Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Navigate to project
cd /workspace

# Deploy
vercel

# Follow prompts and get deployment URL
```

#### Step 3: Deploy to GitHub Pages

```bash
# Initialize Git
git init
git add .
git commit -m "Initial commit"

# Create GitHub repository and push
git remote add origin https://github.com/yourusername/luxwrist.git
git push -u origin main

# In GitHub settings, enable Pages and select /docs or /root branch
```

### Backend Deployment (Heroku, Railway, AWS)

#### Step 1: Prepare Backend

```bash
# Create Procfile
echo "web: npm start --prefix backend" > Procfile

# Create runtime.txt (specify Node version)
echo "node-16.13.0" > runtime.txt
```

#### Step 2: Deploy to Heroku

```bash
# Install Heroku CLI
# https://devcenter.heroku.com/articles/heroku-cli

# Login to Heroku
heroku login

# Create app
heroku create luxwrist-api

# Deploy
git push heroku main

# Set environment variables
heroku config:set NODE_ENV=production
heroku config:set PORT=3000

# View logs
heroku logs --tail
```

#### Step 3: Update Frontend API URL

```bash
# Update .env with production backend URL
VITE_API_URL=https://luxwrist-api.herokuapp.com

# Or hardcode in script.js:
const API_URL = process.env.VITE_API_URL || 'https://luxwrist-api.herokuapp.com';
```

## 🐳 Docker Deployment

### Create Dockerfile

```dockerfile
FROM node:16-alpine

WORKDIR /app

# Copy package files
COPY backend/package*.json ./backend/

# Install dependencies
RUN cd backend && npm install

# Copy frontend files
COPY index.html .
COPY styles.css .
COPY script.js .

# Copy backend source
COPY backend/server.js ./backend/

# Expose ports
EXPOSE 3000

# Start server
CMD ["npm", "start", "--prefix", "backend"]
```

### Create docker-compose.yml

```yaml
version: '3.8'

services:
  luxwrist:
    build: .
    ports:
      - "3000:3000"
      - "8000:8000"
    environment:
      NODE_ENV: production
      PORT: 3000
    volumes:
      - ./backend/database.db:/app/backend/database.db
```

### Build and Run

```bash
# Build Docker image
docker build -t luxwrist:latest .

# Run container
docker run -p 3000:3000 -p 8000:8000 luxwrist:latest

# Or using docker-compose
docker-compose up -d

# View logs
docker-compose logs -f

# Stop container
docker-compose down
```

## 🔧 Troubleshooting

### Issue: Port Already in Use

```bash
# macOS/Linux: Find process using port 3000
lsof -i :3000

# Kill process
kill -9 <PID>

# Windows: Find process using port 3000
netstat -ano | findstr :3000

# Kill process
taskkill /PID <PID> /F

# Use different port
PORT=3001 npm start
```

### Issue: npm install Fails

```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and lock file
rm -rf /workspace/backend/node_modules
rm /workspace/backend/package-lock.json

# Reinstall
cd /workspace/backend
npm install
```

### Issue: SQLite Installation Error

```bash
# macOS
brew install sqlite3

# Ubuntu/Debian
sudo apt-get install sqlite3 libsqlite3-dev

# Windows
# Download from https://www.sqlite.org/download.html
# Or use chocolatey: choco install sqlite
```

### Issue: CORS Errors in Browser

```javascript
// Error: Access to XMLHttpRequest blocked by CORS policy

// Solution: Ensure backend .env includes:
# backend/.env
CORS_ORIGIN=http://localhost:8000

// Restart backend server
npm start --prefix backend
```

### Issue: Products Not Loading

```bash
# 1. Check if backend is running
curl http://localhost:3000/api/products

# 2. Check database
sqlite3 /workspace/backend/database.db "SELECT COUNT(*) FROM products;"

# 3. Check browser console for errors
# F12 -> Console tab

# 4. Reset database
rm /workspace/backend/database.db
npm start --prefix backend
```

### Issue: Cart Data Not Persisting

```javascript
// Check localStorage in browser DevTools
// F12 -> Application -> LocalStorage -> http://localhost:8000

// Clear and reload
localStorage.clear()
location.reload()
```

### Issue: SSL Certificate Error (Production)

```bash
# Use certbot for Let's Encrypt
sudo apt-get install certbot python3-certbot-nginx

# Generate certificate
sudo certbot certonly --nginx -d yourdomain.com

# Use in Node.js
const https = require('https');
const fs = require('fs');

const options = {
    key: fs.readFileSync('/etc/letsencrypt/live/yourdomain.com/privkey.pem'),
    cert: fs.readFileSync('/etc/letsencrypt/live/yourdomain.com/fullchain.pem')
};
```

## 📞 Support

### Check Logs

```bash
# Backend logs
# Terminal where npm start is running - check output

# Frontend logs
# Browser console: F12 -> Console tab

# Database logs
# Check /workspace/backend/database.db file exists
```

### Debug Mode

```javascript
// In script.js, enable debug logging
const DEBUG = true;

if (DEBUG) {
    console.log('Cart items:', cart.items);
    console.log('API response:', response);
}
```

### API Testing

```bash
# Test products endpoint
curl -X GET http://localhost:3000/api/products

# Test contact submission
curl -X POST http://localhost:3000/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test",
    "email": "test@example.com",
    "subject": "Test",
    "message": "Test message"
  }'

# Test newsletter signup
curl -X POST http://localhost:3000/api/newsletter/subscribe \
  -H "Content-Type: application/json" \
  -d '{"email": "subscriber@example.com"}'
```

## 📊 Performance Optimization

### Frontend Optimization

```bash
# Minify CSS (optional)
npm install -g csso-cli
csso styles.css -o styles.min.css

# Minify JavaScript (optional)
npm install -g terser
terser script.js -o script.min.js

# Optimize images
# Use tools like ImageOptim, TinyPNG, or ImageMagick
```

### Backend Optimization

```bash
# Enable gzip compression
npm install compression

// In server.js
const compression = require('compression');
app.use(compression());
```

## 🎓 Learning Resources

- [Node.js Documentation](https://nodejs.org/docs/)
- [Express.js Guide](https://expressjs.com/guide)
- [SQLite Official Docs](https://www.sqlite.org/docs.html)
- [MDN Web Docs](https://developer.mozilla.org/)
- [CSS Tricks](https://css-tricks.com/)

---

**Complete Setup Time**: 15-30 minutes depending on internet speed and system performance.

**Questions?** Refer to README.md and LAB_REPORT.md for additional information.