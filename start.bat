@echo off
REM Music Discovery App - Windows Startup Script
REM This script installs dependencies and starts the application

echo ============================================
echo   Music Discovery App - MoodTunes
echo ============================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    echo.
    pause
    exit /b 1
)

REM Display Node.js version
echo Node.js version:
node --version
echo.

REM Check if npm is installed
where npm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: npm is not installed!
    echo Please install Node.js which includes npm from https://nodejs.org/
    echo.
    pause
    exit /b 1
)

REM Display npm version
echo npm version:
npm --version
echo.

REM Check if node_modules exists
if not exist "node_modules\" (
    echo Installing dependencies...
    echo This may take a few minutes on first run...
    echo.
    call npm install
    if %ERRORLEVEL% NEQ 0 (
        echo.
        echo ERROR: Failed to install dependencies!
        echo Please check your internet connection and try again.
        echo.
        pause
        exit /b 1
    )
    echo.
    echo Dependencies installed successfully!
    echo.
) else (
    echo Dependencies already installed, skipping...
    echo.
)

REM Start the development server
echo Starting Music Discovery App...
echo.
echo The app will automatically open in your default browser.
echo Press Ctrl+C to stop the server.
echo.
echo ============================================
echo.

REM Set environment variable to automatically open browser
set BROWSER=default

REM Start the React development server
call npm start
