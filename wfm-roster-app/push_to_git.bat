@echo off
echo ========================================
echo Pushing to GitHub
echo ========================================
echo.

echo Adding remote repository...
git remote add origin https://github.com/YogeshKomre/RoasterGenerator.git

echo.
echo Pushing to GitHub...
git push -u origin main

echo.
echo ========================================
echo Upload Complete!
echo ========================================
echo.
echo Your repository is now live at:
echo https://github.com/YogeshKomre/RoasterGenerator
echo.
echo Next steps:
echo 1. Deploy backend to Heroku
echo 2. Deploy frontend to Netlify
echo 3. Test your live application
echo.
pause
