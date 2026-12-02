@echo off
title Ambition International School - Local Server
set "PATH=C:\Program Files\nodejs;%PATH%"
cd /d "%~dp0"
echo Starting Ambition International School Website on http://localhost:3000 ...
start "" http://localhost:3000
npm.cmd run start -- -p 3000
pause
