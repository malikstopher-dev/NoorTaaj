@echo off
echo Starting NOORTAAJ VILLAGE development server...
echo.
echo Open http://localhost:3000 in your browser
echo.
node "%~dp0node_modules\next\dist\bin\next" dev --webpack
pause
