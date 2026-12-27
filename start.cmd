@echo off
cd /d "%~dp0"
start "" http://127.0.0.1:4173/
where node >nul 2>nul
if %errorlevel%==0 (
  node scripts\serve.mjs
) else (
  python scripts\serve.py
)
pause
