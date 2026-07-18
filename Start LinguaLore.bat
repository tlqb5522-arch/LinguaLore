@echo off
title AO3 Translator Server

cd /d "%~dp0Backend"

call venv\Scripts\activate

echo.
echo ============================
echo AO3 Translator Starting...
echo ============================
echo.

python translator_server.py

pause