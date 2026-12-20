@echo off
cd /d "%~dp0"
git fetch --all
if errorlevel 1 exit /b 1
git pull --ff-only
if errorlevel 1 exit /b 1
echo Repository updated successfully.
pause
