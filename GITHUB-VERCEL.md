# Portfolio — déploiement automatique GitHub + Vercel

Objectif : **ne plus déposer manuellement**. Tu fais un `push`, Vercel déploie tout seul.

> Cette opération ne se fait qu'**une seule fois**. Ensuite, c'est automatique.

---

## Ce qui est prêt dans le dossier

| Fichier | Rôle |
|---|---|
| `vercel.json` | Configuration Vercel (site statique) |
| `.gitignore` | Ignore les originaux lourds / fichiers système |
| `connect-github.bat` | À lancer **une seule fois** pour relier le projet à GitHub |
| `push.bat` | À lancer à **chaque mise à jour** |
| `GITHUB-VERCEL.md` | Ce guide |

---

## Étape 1 — Créer le dépôt GitHub

1. Va sur **https://github.com/new** (connecte-toi à ton compte GitHub).
2. **Repository name** : `portfolio`
3. Choisis **Private** (recommandé) ou Public.
4. **Ne coche rien** d'autre (pas de README, pas de .gitignore, pas de licence).
5. Clique sur **Create repository**.
6. Copie l'URL affichée, par exemple :
   ```text
   https://github.com/sametonembani/portfolio.git
   ```

---

## Étape 2 — Relier ton dossier à GitHub

1. Dans le dossier `Portofolio`, double-clique sur **`connect-github.bat`**.
2. Colle l'URL copiée à l'étape 1, puis Entrée.
3. Si une fenêtre GitHub s'ouvre, connecte-toi et autorise.
4. Tu dois voir : **« Parfait ! GitHub est connecté. »**

---

## Étape 3 — Connecter Vercel à GitHub (une seule fois)

1. Va sur **https://vercel.com** et connecte-toi (avec GitHub, c'est le plus simple).
2. Clique sur **Add New...** → **Project**.
3. Importe le dépôt GitHub **`portfolio`**.
4. Réglages du projet :

   | Réglage | Valeur |
   |---|---|
   | Framework Preset | `Other` |
   | Root Directory | *(laisser vide)* |
   | Build Command | *(laisser vide — site statique)* |
   | Output Directory | *(laisser vide)* |

5. Clique sur **Deploy**.

Vercel va donner une URL du type `https://portofolio.vercel.app` (ou un nom proche selon le nom du projet).

> **Note sur le domaine "bizarre"** : l'URL `https://sametonembani-pi201oqau-mbani2.vercel.app/` ressemble à une URL de déploiement preview. Le domaine stable de production est visible dans Vercel → Project → **Settings → Domains** (ex. `portofolio.vercel.app`). Si tu veux un domaine propre, renomme le projet ou ajoute un domaine dans cet écran.  
> Si tu changes le domaine, remplace l'ancienne URL dans `index.html`, les pages `projet-*.html`, `confidentialite.html`, `mentions-legales.html`, `sitemap.xml` et `robots.txt` (ou dis-le moi et je le ferai).

---

## Étape 4 — Ton quotidien

À chaque fois que tu veux publier une modification :

1. Double-clique sur **`push.bat`**.
2. Tape un petit message, par exemple :
   ```text
   mise a jour tarifs
   ```
3. Appuie sur Entrée.

Vercel reçoit le push et déploie automatiquement.

---

## Vérifier le déploiement

- Dans Vercel : onglet **Deployments** → le dernier déploiement doit être **Ready**.
- Dans le navigateur : ouvre l'URL du site et fais **Ctrl + F5** pour forcer le rafraîchissement.

---

## Enlever le site de Netlify (ancien hébergement)

Je ne peux pas le faire depuis ton ordinateur (il faut être connecté à ton compte Netlify), mais voici les étapes :

1. Va sur **https://app.netlify.com** et connecte-toi.
2. Ouvre le site **imaginative-cajeta-23c795** (l'ancien site).
3. Va dans **Site configuration** (ou **Site settings**) → descends jusqu'à **Danger zone**.
4. Clique sur **Delete this site** (ou **Delete project**) et confirme.

Optionnel (avant suppression) : dans **Domain management**, tu peux noter l'ancien domaine si besoin. Une fois supprimé, l'URL Netlify ne pointera plus vers ton portfolio.

> Les références Netlify ont déjà été nettoyées dans le code du projet (metas/canonical/sitemap/formulaires).

---

## Formulaires

Les formulaires (contact + réservation) envoient via **FormSubmit** (`sametonembani@gmail.com`), pas via Netlify Forms. Ils fonctionnent sur Vercel tel quel.
- Au **premier envoi**, FormSubmit envoie un e-mail d'activation : clique le lien une fois.
- Pour changer l'adresse de réception : modifie `FORM_ENDPOINT` dans `js/main.js` et `js/booking.js`, et l'attribut `action` des formulaires dans `index.html` et `reservation.html`.

---

## Dépannage rapide

| Problème | Solution |
|---|---|
| `git push` demande un login | Connecte-toi à GitHub dans la fenêtre qui s'ouvre |
| « GitHub n'est pas encore connecté » | Lance `connect-github.bat` une fois |
| Build Vercel en erreur | Projet statique : vérifie que Build Command est vide et Output Directory vide |
| Ancienne URL Netlify encore visible | Vérifie les metas/canonical/sitemap (normalement déjà remplacés) |
| Le formulaire n'envoie pas | Vérifie l'activation FormSubmit (premier envoi) et l'adresse dans `js/main.js` / `js/booking.js` |

