# Portfolio — Sametone MBANI

Site vitrine minimaliste et bilingue (FR/EN) pour les affiches publicitaires.

## Structure

```
Portofolio/
├── index.html            ← page d'accueil (accueil, réalisations, services, à propos, réserver)
├── reservation.html      ← prise de rendez-vous (créneaux + formulaire)
├── projet-*.html         ← 10 pages détail (une par projet) — générées automatiquement
├── sitemap.xml           ← pour Google (généré)
├── robots.txt            ← pour Google (généré)
├── css/style.css         ← styles
├── js/
│   ├── i18n.js           ← traduction FR/EN, thème clair/sombre, menu (commun à toutes les pages)
│   ├── hero3d.js         ← carrousel 3D du hero (CSS 3D + JS, sans dépendance)
│   ├── booking.js        ← page rendez-vous : créneaux, récapitulatif, envoi
│   └── main.js           ← galerie, filtres, visionneuse, formulaire + LISTE DES AFFICHES
├── data/projects.json    ← CONTENU des pages détail (titres, textes, livrables, outils)
├── tools/generate_projects.py  ← génère les pages détail depuis projects.json
└── assets/
    ├── favicon-32.png    ← icône onglet navigateur
    ├── apple-touch-icon.png
    ├── icon-512.png
    ├── og-image.jpg      ← aperçu lors du partage sur WhatsApp/Réseaux sociaux
    └── posters/
        ├── *.webp        ← images utilisées par le site (3,4 Mo au total)
        └── _original/    ← vos fichiers originaux (JPG/PNG) — ne pas supprimer
```

## Personnaliser

1. **Textes** — toutes les traductions FR/EN sont dans `I18N` (`js/i18n.js`).
   La bio, les compétences et les textes de contact sont des versions
   provisoires : remplacez-les par votre propre parcours.

2. **Titres / clients / années** — tableau `POSTERS` en haut de `js/main.js`.
   Pour chaque affiche : `src` (fichier), `slug` (page détail), `title` FR/EN,
   `client`, `year`, `category` (`campaign` | `event` | `culture`), `w` / `h`.

3. **Ajouter une affiche**
   - Déposez l'image dans `assets/posters/`
   - Convertissez-la en WebP pour la vitesse :
     ```powershell
     python -c "from PIL import Image; im=Image.open('image.jpg').convert('RGB'); im.thumbnail((1800,1800)); im.save('image.webp','WEBP',quality=88)"
     ```
   - Ajoutez une entrée dans `POSTERS` avec ses dimensions (`w` / `h`)
   - Ajoutez le projet dans `data/projects.json` puis lancez le générateur

4. **Couleur d'accent** — `--accent` dans `css/style.css` (orange `#ff4d00`).

5. **Vos coordonnées** — section `#contact` de `index.html`
   (e-mail, WhatsApp, Instagram, TikTok).

## Modifier le contenu des pages détail

**Un seul fichier à éditer : `data/projects.json`**

Chaque projet contient `title`, `client`, `brief` (le défi), `idea` (l'idée),
`result`, `deliverables` (livrables) et `tools` — en français **et** en anglais.

Puis régénérez les pages :
```powershell
python tools/generate_projects.py
```
Et redéployez le dossier sur Netlify.

## Formulaire de contact

Le formulaire utilise **Netlify Forms** (gratuit, sans code serveur) :
les messages arrivent dans votre tableau de bord Netlify →
**Site → Forms**. Vous pouvez aussi activer une notification par e-mail.

⚠️ Le formulaire ne fonctionne **que sur le site déployé** (pas en
double-cliquant `index.html`). Les messages sont stockés dans le tableau
de bord Netlify.

## Navigation & ordre de la page d'accueil

Le menu suit exactement l'ordre des sections :

| Menu | Section | Ancre |
| --- | --- | --- |
| Accueil | Hero | `#hero` |
| Réalisations | Galerie | `#travaux` |
| Services | Tarifs + packs | `#services` |
| À propos | Bio + processus en 4 étapes | `#apropos` |
| — | Témoignages (section hors menu) | `#temoignages` |
| **Réserver** (bouton orange) | Section finale CTA + formulaire | `#reserver` / formulaire `#contact` |

Numérotation affichée : `01 — Réalisations`, `02 — Services`, `03 — À propos`,
`04 — Témoignages`, `05 — Réserver` (toutes en orange accent).

- `Réserver` est un **bouton** (classe `nav__book`) qui mène à `reservation.html`.
- `Contact` n'est plus dans le menu : le lien est **dans le pied de page**
  (`#contact`, qui pointe vers le formulaire en bas de la section finale).
- La section finale `#reserver` contient : titre, boutons *Choisir un créneau* /
  *WhatsApp*, les 4 conditions (délai, retouches, acompte, Mobile Money) et le
  formulaire de contact existant.
- Un bouton **WhatsApp flottant** (48×48, fond `#141414`, bordure orange, icône
  orange) est présent sur l'accueil ; au survol il passe en orange avec
  l'infobulle « Discuter sur WhatsApp » (`wa.tip` dans `js/i18n.js`).
- Les **témoignages** sont actifs (`#temoignages`) avec trois vrais retours
  clients ; les textes se modifient dans `js/i18n.js` (`quote.1` … `quote.3`
  et `quote.1.by` … `quote.3.by`, en FR et en EN).

## Tarifs

Section « Services & tarifs » de `index.html` : 5 packs avec prix, livrables,
bouton **Réserver un créneau** (vers `reservation.html`) et bouton
**Demander un devis** (WhatsApp pré-rempli).

| Pack | Prix |
| --- | --- |
| Affiche publicitaire | 7 500 FCFA |
| Affiche + déclinaisons | 12 000 FCFA |
| Campagne complète | 20 000 FCFA |
| Pack social media | 25 000 FCFA |
| Identité visuelle | 45 000 FCFA |

Suppléments affichés sous la grille : urgence 48 h +30 %, version anglaise
+3 000 FCFA, fichiers sources +5 000 FCFA, impression = devis imprimeur.

Les prix sont **indicatifs** : ajustez-les dans `js/i18n.js` (clés
`pack.1.price` … `pack.5.price`, en FR **et** en EN). Le texte affiché
directement dans `index.html` sert de repli sans JavaScript : pensez à le
mettre à jour aussi.

## Prise de rendez-vous (`reservation.html`)

Page autonome : choix de la prestation, d'un jour (12 prochains jours ouvrés,
dimanche exclu) et d'une heure (09:00, 10:30, 12:00, 14:30, 16:00, 17:30),
puis coordonnées. Le récapitulatif se met à jour en direct.

- **Sur le site déployé** : la demande part dans **Netlify Forms**
  (formulaire `rendez-vous` → tableau de bord Netlify → Forms).
- **En local (double-clic)** : l'envoi bascule automatiquement sur WhatsApp
  avec le message pré-rempli (nom, pack, créneau, précisions).
- Le lien « Confirmer sur WhatsApp » reste disponible dans tous les cas.

Pour changer les horaires proposés : `TIMES` dans `js/booking.js`.
Pour changer le nombre de jours affichés : `DAY_COUNT`. Pour fermer un autre
jour que le dimanche : la condition `cursor.getDay() !== 0` (0 = dimanche).

## Export PDF

Bouton « Télécharger le portfolio (PDF) » → boîte d'impression → choisissez
« Enregistrer au format PDF ». Le site s'imprime proprement (menu, formulaire
et boutons masqués, affiches en 3 colonnes).

## Référencement (Google)

- `sitemap.xml` + `robots.txt` générés automatiquement
- Données structurées **Person** (nom, métier, e-mail, réseaux) dans `index.html`
- Aperçu Open Graph sur chaque page (partage WhatsApp/Instagram/TikTok)
- Pour être trouvé sur « designer graphique [votre ville] », créez aussi une
  fiche **Google Business Profile** (gratuit)

## Mettre en ligne

Le site fonctionne en double-cliquant `index.html`, mais pour que des clients
le voient il faut l'héberger : Netlify, Vercel, GitHub Pages ou un hébergeur
classique (OVH, o2switch…). Gratuit sur Netlify : glissez le dossier
`Portofolio` sur netlify.com/drop.

⚠️ Le chemin de `assets/og-image.jpg` dans `index.html` doit être préfixé par
`https://votre-domaine` pour que l'aperçu de partage fonctionne partout.

## Fonctionnalités

- Bilingue FR/EN (mémorisé au rechargement)
- Galerie filtrée par catégorie + 10 pages détail de projet
- Visionneuse plein écran (clic, flèches ← →, Échap)
- Formulaire de contact (Netlify Forms) + grille tarifaire 5 packs + export PDF
- Prise de rendez-vous en ligne (créneaux) + repli WhatsApp automatique
- Responsive + menu mobile
- Animations au scroll (désactivées si « réduction des mouvements »)
- Contenu visible même si JavaScript est désactivé


## Portrait 3D (section « À propos »)

- Fichier : `assets/images/portrait-sametone.png` — PNG **détouré** (fond transparent),
  recadré en buste (plan poitrine, **sans les mains**), 434 × 581 px.
  L'original reste intact sur le Bureau.
- Trois couches en CSS 3D (`perspective` + `preserve-3d`) : carte sombre arrondie
  avec halo orange (`translateZ(-40px)`), portrait (`translateZ(18px)`, fondu du bas
  via `mask-image`), deux badges verre dépoli (`translateZ(58px / 74px)`).
- Interaction : `js/portrait3d.js` — inclinaison `rotateX/rotateY` limitée à **±8°**
  au survol, retour neutre en `0.4s ease-out`, désactivée sur écran tactile et si
  `prefers-reduced-motion`.
- Pour changer le portrait : déposer un PNG détouré au même cadrage, puis ajuster
  `width`/`height` sur la balise `<img class="portrait3d__img">` dans `index.html`.
