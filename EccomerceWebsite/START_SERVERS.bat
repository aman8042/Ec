@echo off
echo Starting Full-Stack Authentication System...
echo.

echo Step 1: Starting Backend Server...
cd /d "C:\Users\yadav\Desktop\EccomerceWebsite\backend"
start "Backend Server" cmd /k "node app.js"

echo Step 2: Waiting 3 seconds for backend to start...
timeout /t 3 /nobreak >nul

echo Step 3: Starting Frontend Server...
cd /d "C:\Users\yadav\Desktop\EccomerceWebsite\frontend"
start "Frontend Server" cmd /k "npm run dev"

echo.
echo Both servers are starting...
echo Backend: http://localhost:5000
echo Frontend: http://localhost:5173
echo.
echo If you see "Network error", ensure MongoDB is running and MONGO_URI is set.
echo Example: set MONGO_URI=mongodb://127.0.0.1:27017/user_cred
pause
