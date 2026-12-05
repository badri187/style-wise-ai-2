@echo off
setlocal
cd /d "%~dp0"

where py >nul 2>nul
if %errorlevel%==0 (
  set PY_CMD=py -3
  goto :run
)
where python >nul 2>nul
if %errorlevel%==0 (
  python --version >nul 2>nul
  if %errorlevel%==0 (
    set PY_CMD=python
    goto :run
  )
)
where python3 >nul 2>nul
if %errorlevel%==0 (
  python3 --version >nul 2>nul
  if %errorlevel%==0 (
    set PY_CMD=python3
    goto :run
  )
)

echo Python 3 was not found on PATH.
echo Either install Python 3.11+ from https://www.python.org/downloads/
echo OR open public\index.html directly in your browser and click "AI Key Settings".
pause
exit /b 1

:run
echo Starting STYLEWISE AI local server with Gemini API (.env)...
start "" "http://127.0.0.1:8765/stylewise"
%PY_CMD% local-runtime\server.py
pause
