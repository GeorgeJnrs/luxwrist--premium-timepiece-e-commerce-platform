@echo off
REM LuxWrist Quick Start Script for Windows
REM This script starts both backend and frontend servers

cls
echo ============================================================
echo   LuxWrist E-Commerce Website - Quick Start
echo ============================================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo Error: Node.js is not installed or not in PATH
    echo Please install Node.js v16+ from https://nodejs.org
    pause
    exit /b 1
)

echo Node.js found: 
node -v
echo.

REM Install backend dependencies if needed
echo Installing backend dependencies...
cd backend
if not exist "node_modules" (
    call npm install
) else (
    echo Backend dependencies already installed
)
cd ..
echo.

REM Create .env file if it doesn't exist
if not exist "backend\.env" (
    echo Creating .env file from template...
    copy backend\.env.example backend\.env
)

echo.
echo ============================================================
echo   Starting LuxWrist Services
echo ============================================================
echo.

REM Start backend
echo Starting Backend Server...
start cmd /k "cd backend && npm start"

REM Wait for backend to start
timeout /t 3 /nobreak

REM Start frontend
echo Starting Frontend Server...

REM Try http-server first
where http-server >nul 2>nul
if %errorlevel% equ 0 (
    echo Using http-server
    start cmd /k "http-server -p 5173"
) else (
    echo Using Python http.server
    start cmd /k "python -m http.server 5173"
)

timeout /t 2 /nobreak

echo.
echo ============================================================
echo   LuxWrist is ready!
echo ============================================================
echo.
echo Access the website:
echo   Frontend:  http://localhost:5173
echo   API:       http://localhost:3000/api/health
echo.
echo Features:
echo   * Browse luxury watches
echo   * Add items to shopping cart
echo   * Submit contact form
echo   * Subscribe to newsletter
echo.
echo Note: You now have two command windows open (backend and frontend)
echo Close them when finished.
echo.
pause