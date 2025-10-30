@echo off
setlocal enabledelayedexpansion

echo ========================================
echo Uploading to GitHub
echo ========================================
echo.

echo Step 1: Checking git status...
git status
echo.

echo Step 2: Adding remote repository...
git remote add origin https://github.com/YogeshKomre/RoasterGenerator.git
echo.

echo Step 3: Pushing to GitHub...
echo Please authenticate with your GitHub Personal Access Token when prompted.
echo.
git push -u origin main

echo.
echo ========================================
echo Upload Complete!
echo ========================================
echo.
echo Your repository is now live at:
echo https://github.com/YogeshKomre/RoasterGenerator
echo.
pause
