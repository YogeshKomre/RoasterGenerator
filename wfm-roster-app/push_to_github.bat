@echo off
echo ========================================
echo Pushing to GitHub Repository
echo ========================================
echo.

echo [1/4] Configuring Git...
git config --global user.name "YogeshKomre"
git config --global user.email "yogesh@example.com"

echo [2/4] Initializing Git repository...
git init

echo [3/4] Adding all files...
git add .

echo [4/4] Committing files...
git commit -m "Initial commit: WFM Roster Generator AI - Complete full-stack application"

echo.
echo ========================================
echo Ready to push to GitHub
echo ========================================
echo.
echo Next steps:
echo 1. Ensure your GitHub repository exists at:
echo    https://github.com/YogeshKomre/RoasterGenerator
echo.
echo 2. Run this command to push:
echo    git branch -M main
echo    git remote add origin https://github.com/YogeshKomre/RoasterGenerator.git
echo    git push -u origin main
echo.
echo 3. You may need to authenticate with GitHub
echo.
pause
