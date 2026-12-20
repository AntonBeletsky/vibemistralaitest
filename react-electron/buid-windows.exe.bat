@echo off
cd /d "%~dp0"
call npm install
if errorlevel 1 exit /b 1
call npm run dist
if errorlevel 1 exit /b 1
if not exist "winexe\FORM-Store.exe" (
  echo Build failed: FORM-Store.exe was not found.
  exit /b 1
)
echo Working EXE is ready: winexe\FORM-Store.exe
pause
