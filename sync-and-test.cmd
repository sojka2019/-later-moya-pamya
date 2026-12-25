@echo off
chcp 65001 >nul
setlocal

cd /d "%~dp0"

echo ========================================
echo   НАГАДУВАННЯ — ОНОВЛЕННЯ З GITHUB
echo ========================================
echo.

git pull --ff-only origin voice-parser-integration
if errorlevel 1 goto update_failed

echo.
echo ========================================
echo   ЗАПУСК УСІХ ТЕСТІВ
echo ========================================
echo.

node --test voice-parser
if errorlevel 1 goto tests_failed

echo.
echo ========================================
echo   УСПІХ: УСІ ТЕСТИ ПРОЙШЛИ
echo ========================================
pause
exit /b 0

:update_failed
echo.
echo ПОМИЛКА ОНОВЛЕННЯ. ТЕСТИ НЕ ЗАПУЩЕНО.
pause
exit /b 1

:tests_failed
echo.
echo ПОМИЛКА: Є ТЕСТИ, ЩО НЕ ПРОЙШЛИ.
pause
exit /b 1
