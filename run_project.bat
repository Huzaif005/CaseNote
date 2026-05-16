@echo off
echo ===========================================
echo Starting Crime Case Management System...
echo ===========================================

:: Start the Node.js backend server
cd backend
start "CrimeSys Backend" "C:\Program Files\nodejs\node.exe" server.js

:: Wait for a couple of seconds to ensure the server starts
timeout /t 3 /nobreak > NUL

:: Open the frontend in the default web browser
echo Opening the application in your browser...
start http://localhost:3000

echo Done! The server is running in the new window.
