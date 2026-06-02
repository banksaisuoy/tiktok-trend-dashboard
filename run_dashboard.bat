@echo off
cd /d "%~dp0"
echo Starting TikTok Dashboard...
:: Start a parallel process that waits 5 seconds and then opens the browser
start "" cmd /c "timeout /t 5 > nul && start http://localhost:3000"
:: Start the Next.js development server
npm run dev
