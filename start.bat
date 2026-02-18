@echo off
echo Starting CareNest Daycare Dashboard...
echo.

REM Check if port 3000 is available
netstat -ano | find ":3000" >nul
if errorlevel 1 (
    echo Port 3000 is available
    set PORT=3000
) else (
    echo Port 3000 is in use, trying 3001
    netstat -ano | find ":3001" >nul
    if errorlevel 1 (
        set PORT=3001
    ) else (
        echo Port 3001 is in use, trying 3002
        set PORT=3002
    )
)

echo Starting development server on port %PORT%...
echo.
set PORT=%PORT%
npm run dev
