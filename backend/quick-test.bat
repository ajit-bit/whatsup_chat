@echo off
echo.
echo ========================================
echo   WhatsApp Bot - Quick Test
echo ========================================
echo.
echo This will create a test customer with sample messages
echo so you can see your dashboard working immediately.
echo.
pause
echo.
echo Creating test customer...
node create-test-customer.js
echo.
echo ========================================
echo   DONE!
echo ========================================
echo.
echo Now:
echo 1. Go to your dashboard in the browser
echo 2. Refresh the page (F5)
echo 3. You should see a test customer appear
echo 4. Click on it to see the messages
echo.
pause
