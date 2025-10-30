@echo off
echo ========================================
echo WFM Roster Generator AI - Start Script
echo ========================================
echo.

echo Starting Backend Server...
start cmd /k "cd backend && venv\Scripts\activate.bat && python main.py"

timeout /t 3 /nobreak

echo Starting Frontend Development Server...
start cmd /k "cd frontend && npm start"

echo.
echo ========================================
echo Application is starting...
echo Backend: http://localhost:8000
echo Frontend: http://localhost:3000
echo ========================================
