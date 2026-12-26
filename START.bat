@echo off
cd /d "%~dp0"
if not exist package.json (echo Right click the zip, choose Extract All, then run START.bat again. & pause & exit /b)
where node >nul 2>nul || (echo Node.js is not installed. Install version 22.13 or newer from nodejs.org & pause & exit /b)
node -v
call npm install || (echo Install failed. Send a screenshot of this window. & pause & exit /b)
echo Open http://localhost:3000 in your browser. Keep this window open.
start "" cmd /c "timeout /t 4 >nul & start http://localhost:3000"
call npm start
pause
