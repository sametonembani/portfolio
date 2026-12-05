@echo off
setlocal
cd /d "%~dp0"

git remote get-url origin >nul 2>&1
if errorlevel 1 (
  echo Erreur : GitHub n'est pas encore connecte.
  echo Lance d'abord connect-github.bat une seule fois.
  pause
  exit /b 1
)

set /p "msg=Message de mise a jour : "
if "%msg%"=="" (
  echo Annule : aucun message saisi.
  pause
  exit /b 1
)

git add .
git commit -m "%msg%" || echo Rien a committer (deja a jour).
git push

if errorlevel 1 (
  echo Echec du push. Verifie ta connexion Internet et ton compte GitHub.
) else (
  echo C'est envoye ! Vercel va deployer automatiquement.
)
pause
