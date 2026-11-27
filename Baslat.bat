@echo off
title Kactakalkar Sunucusu
echo Lutfen bekleyin, sunucu baslatiliyor...
start /b node.exe server.js
timeout /t 2 /nobreak >nul
start http://localhost
exit
