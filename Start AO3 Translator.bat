@echo off
title AO3 Translator Server

cd /d D:\AO3Translator\Backend

call venv\Scripts\activate

echo.
echo ============================
echo AO3 Translator Starting...
echo ============================
echo.

python translator_server.py

pause