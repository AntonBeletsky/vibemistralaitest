@echo off
cd /d "%~dp0"
if not exist "winexe" mkdir "winexe"
call npm install
if errorlevel 1 exit /b 1
call npm run dist
if errorlevel 1 exit /b 1
if not exist "release\FORM-Store-Setup-*.exe" (
  echo Build failed: Windows installer was not found.
  exit /b 1
)
for %%F in ("release\FORM-Store-Setup-*.exe") do copy /y "%%F" "winexe\"
echo Windows installer is ready in the winexe folder.
pause
