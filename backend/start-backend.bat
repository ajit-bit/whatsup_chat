@echo off
echo.
echo ========================================
echo   Starting WhatsApp Bot Backend
echo ========================================
echo.
echo Server will start on port 5000
echo.
echo IMPORTANT: After starting, open another terminal and run:
echo    ngrok http 5000
echo.
echo Then configure Twilio webhook with the ngrok URL
echo.
pause
echo.
echo Starting server...
echo.
npm start
