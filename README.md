# Lowgan Ellsworth : page de présentation

Page unique, statique, publiée sur GitHub Pages.

## Où sont les choses
| Quoi | Où | Au nom de |
| --- | --- | --- |
| Code du site | GitHub, dépôt `loowblockofficiel-ui/lowgan` | Lowgan Ellsworth (Kodjo Arnold Assimado) |
| Hébergement | GitHub Pages (gratuit) | même compte GitHub |
| Adresse du site | https://lowganellsworth.africa (l'ancienne adresse …github.io/lowgan redirige vers elle) | |
| Nom de domaine | lowganellsworth.africa, acheté chez Namecheap (réglages DNS : 4 lignes A vers GitHub Pages + www en CNAME) | Lowgan Ellsworth. Date de renouvellement : à compléter |
| Base de données | aucune | |

Aucun mot de passe ne doit être écrit ici.

## Modifier un texte, un lien, un numéro
Tout est dans **`content/site.ts`**. Rien d'autre à toucher.
- Un champ vide (`""`) ou `null` n'est pas affiché.
- Photos : envoyer le JPG à Claude Code, qui le prépare en deux tailles légères (`nom-640.webp` et `nom-1080.webp` dans `public/photos/`) et écrit `"/photos/nom"` dans le champ `src`.
- Sons : déposer le MP3 dans `public/audio/`, puis écrire son chemin dans le champ `fichier` de l'extrait.

## Avant chaque publication : la vérification du contenu
`npm test` vérifie `content/site.ts` : liens Instagram et YouTube remplis, sons, covers et photos présents, plus aucun « à fournir ». Si quelque chose manque, la publication s'arrête et l'onglet **Actions** dit quoi corriger.

## Compteur de visites (GoatCounter)
- Ne pas compter ses propres visites : ouvrir une fois https://lowganellsworth.africa/?moi=1 sur chaque appareil (pour annuler : ?moi=0).
- Liens par contact : envoyer https://lowganellsworth.africa/?de=getafrica (un mot différent par contact). Dans GoatCounter, la visite apparaît sous « /?de=getafrica » et les écoutes sous « ecoute-la-mue (getafrica) ».
- Sans cookie et sans donnée personnelle : aucun bandeau de consentement n'est nécessaire.
- Compte : visites, écoutes de chaque son (`ecoute-…`), clics WhatsApp, email, Instagram et YouTube (`clic-…`).
- Lecture des chiffres : https://CODE.goatcounter.com (CODE = le nom choisi à la création du compte).
- Réglage : dans GitHub, **Settings → Secrets and variables → Actions → onglet Variables**, variable `NEXT_PUBLIC_ANALYTICS_ID` = CODE. Ce n'est pas un secret. Sans cette variable, rien n'est compté.

## Animations
- Bibliothèque unique : GSAP avec ScrollTrigger (paquet npm `gsap`), chargée après l'affichage de la page (src/lib/animations.ts).
- Apparition des sections au défilement (attribut `data-apparition`), barre de progression et onde sonore du lecteur (src/components/AudioPlayer.tsx, sans bibliothèque).
- Moment immersif sur l'accueil : la photo plein écran passe de l'ombre à la lumière et se rapproche pendant qu'on descend (src/lib/animations.ts, attribut `data-immersion`).
- Navigation en bas de l'écran (src/components/Navigation.tsx), mini-lecteur collant (dans AudioPlayer.tsx), fil de lecture en haut, titres révélés, éléments en cascade (`data-apparition`), photos dévoilées (`data-devoile`), filets du coffre-fort (`data-filet`).
- Le son en cours a une jauge réglable (on la fait glisser), des boutons −15 s / +15 s et le temps écoulé ; le mini-lecteur a aussi −15 s / +15 s.
- Pendant l'écoute, l'écran du téléphone reste allumé (Wake Lock) et le son s'affiche sur l'écran verrouillé avec sa cover (Media Session).
- Mise en page : une colonne sur téléphone, deux colonnes sur ordinateur (à partir de 1000 px).
- Tout est coupé si l'appareil demande moins de mouvement (réglage « réduire les animations »).

## Discrétion
La page est marquée « ne pas indexer » : Google et les autres moteurs ne l'affichent pas. Elle n'a pas de plan du site (sitemap). Le fichier robots.txt laisse passer les robots, pour que WhatsApp puisse afficher l'aperçu du lien.

## Nom de domaine
- Réglage côté GitHub : **Settings → Pages → Custom domain** = `lowganellsworth.africa`, case **Enforce HTTPS** cochée.
- Réglage côté Namecheap (Advanced DNS) : A `@` → 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153 ; CNAME `www` → loowblockofficiel-ui.github.io.
- Les rappels de renouvellement arrivent chez Namecheap sur l'email du compte : vérifier que c'est loowblock.officiel@gmail.com.

## Publier une nouvelle version
Chaque envoi sur la branche `main` publie le site automatiquement (2 à 3 minutes).
Suivi : onglet **Actions** du dépôt. Le numéro de version augmente à chaque publication ; il n'est pas affiché, mais se lit dans le code de la page (attribut `data-version` du pied de page).

## Revenir à la version précédente
Sur GitHub : onglet **Actions** → choisir l'ancienne publication réussie → **Re-run all jobs**.
Pour annuler un changement de façon durable : demander à Claude Code « annule le dernier changement sur main » (git revert).

## Pour les développeurs
- `npm install`, `npm run dev` (aperçu local), `npm run lint` (vérification), `npm run build` (site dans `out/`).
- Couleurs et polices : `src/app/globals.css`, reprises de `charte.md`.
