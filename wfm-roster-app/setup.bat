@echo off
echo ========================================
echo WFM Roster Generator AI - Setup Script
echo ========================================
echo.

echo [1/4] Creating backend virtual environment...
cd backend
python -m venv venv
call venv\Scripts\activate.bat
echo [2/4] Installing backend dependencies...
pip install -r requirements.txt
cd ..
echo.

echo [3/4] Installing frontend dependencies...
cd frontend
call npm install
cd ..
echo.

echo [4/4] Setup complete!
echo.
echo ========================================
echo To start the application:
echo.
echo Terminal 1 (Backend):
echo   cd backend
echo   venv\Scripts\activate.bat
echo   python main.py
echo.
echo Terminal 2 (Frontend):
echo   cd frontend
echo   npm start
echo.
echo ========================================
pause
