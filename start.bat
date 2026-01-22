@echo off
REM =============================================================================
REM Music Discovery App - Startup Script for Windows
REM =============================================================================
REM
REM This script will:
REM 1. Check if Node.js is installed
REM 2. Install dependencies if node_modules doesn't exist
REM 3. Start the development server
REM 4. Automatically open the browser
REM
REM Usage: Double-click this file or run from command prompt
REM =============================================================================

echo.
echo ========================================
echo   MoodBeats - Music Discovery App
echo ========================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% neq 0 (
    echo [ERROR] Node.js is not installed!
    echo.
    echo Please install Node.js from: https://nodejs.org/
    echo Download the LTS version and run the installer.
    echo.
    pause
    exit /b 1
)

REM Display Node.js version
echo [INFO] Node.js version:
node --version
echo.

REM Check if npm is available
where npm >nul 2>nul
if %ERRORLEVEL% neq 0 (
    echo [ERROR] npm is not available!
    echo Please reinstall Node.js from: https://nodejs.org/
    pause
    exit /b 1
)

REM Check if node_modules exists
if not exist "node_modules\" (
    echo [INFO] Installing dependencies...
    echo This may take a few minutes on first run.
    echo.
    call npm install
    if %ERRORLEVEL% neq 0 (
        echo.
        echo [ERROR] Failed to install dependencies!
        echo Please check your internet connection and try again.
        pause
        exit /b 1
    )
    echo.
    echo [SUCCESS] Dependencies installed successfully!
    echo.
)

REM Start the development server
echo [INFO] Starting development server on port 3001...
echo.
echo The application will open in your default browser shortly.
echo If it doesn't open automatically, navigate to: http://localhost:3001
echo.
echo Press Ctrl+C to stop the server.
echo.

REM Set environment variable to open browser automatically
set BROWSER=true

REM Set port to 3001
set PORT=3001

REM Start the React development server
call npm start

REM If server exits, pause to see any error messages
pause
