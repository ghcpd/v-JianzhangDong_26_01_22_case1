@echo off
setlocal

if not exist node_modules (
  echo Installing dependencies...
  npm install
)

echo Starting Moodwave on http://localhost:5173 ...
start http://localhost:5173
npm run dev
