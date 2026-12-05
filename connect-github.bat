@echo off
setlocal
cd /d "%~dp0"

echo ==========================================
echo  Connexion initiale Portofolio - GitHub
echo ==========================================
echo.
echo 1. Cree d'abord le depot sur https://github.com/new
echo    Nom : portfolio   (prive recommande)
echo    Ne coche PAS "Add a README", ni licence, ni .gitignore.
echo.
echo 2. Copie l'URL HTTPS affichee par GitHub, par exemple :
echo    https://github.com/sametonembani/portfolio.git
echo.

set /p "url=Colle l'URL ici : "
if "%url%"=="" (
  echo Annule : aucune URL saisie.
  pause
  exit /b 1
)

git remote remove origin >nul 2>&1
git remote add origin "%url%"
git branch -M main

echo Envoi initial vers GitHub...
git push -u origin main

if errorlevel 1 (
  echo Echec. Verifie l'URL et connecte-toi a GitHub quand la fenetre s'ouvre.
) else (
  echo Parfait ! GitHub est connecte.
  echo Va maintenant sur https://vercel.com/new pour importer le depot.
)
pause

