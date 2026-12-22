@echo off
setlocal
cd /d "%~dp0"
title Suite de Programas - Opcion B V0.3.4
where node.exe >nul 2>nul
if errorlevel 1 (
 echo.
 echo No se encuentra Node.js. Instala Node.js desde su fuente oficial.
 echo Este lanzador no instala nada por su cuenta.
 pause
 exit /b 1
)
node.exe "%~dp0servidor.js"
if errorlevel 1 (
 echo.
 echo La Suite no pudo iniciarse. Revisa los mensajes anteriores.
 pause
)
