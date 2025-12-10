@echo off
echo.
echo ========================================
echo   Installing ngrok
echo ========================================
echo.
echo This will install ngrok globally using npm.
echo.
pause
echo.
echo Installing...
npm install -g ngrok
echo.
echo ========================================
echo   Verifying Installation
echo ========================================
echo.
ngrok --version
echo.
echo ========================================
echo   Installation Complete!
echo ========================================
echo.
echo Next steps:
echo 1. Run: ngrok http 5000
echo 2. Copy the https URL
echo 3. Configure Twilio webhook
echo.
pause
