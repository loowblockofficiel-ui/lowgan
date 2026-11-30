# Lowgan Ellsworth : page de présentation

Page unique, statique, publiée sur GitHub Pages.

## Où sont les choses
| Quoi | Où | Au nom de |
| --- | --- | --- |
| Code du site | GitHub, dépôt `loowblockofficiel-ui/lowgan` | Lowgan Ellsworth (Kodjo Arnold Assimado) |
| Hébergement | GitHub Pages (gratuit) | même compte GitHub |
| Adresse provisoire | https://loowblockofficiel-ui.github.io/lowgan/ | |
| Nom de domaine | lowganellsworth.africa (pas encore acheté) | à compléter : vendeur, date de renouvellement |
| Base de données | aucune | |

Aucun mot de passe ne doit être écrit ici.

## Modifier un texte, un lien, un numéro
Tout est dans **`content/site.ts`**. Rien d'autre à toucher.
- Un champ vide (`""`) ou `null` n'est pas affiché.
- Photos : envoyer le JPG à Claude Code, qui le prépare en deux tailles légères (`nom-640.webp` et `nom-1080.webp` dans `public/photos/`) et écrit `"/photos/nom"` dans le champ `src`.
- Sons : déposer le MP3 dans `public/audio/`, puis écrire son chemin dans le champ `fichier` de l'extrait.

## Avant chaque publication : la vérification du contenu
`npm test` vérifie `content/site.ts` : liens Instagram et YouTube remplis, sons, covers et photos présents, plus aucun « à fournir ». Si quelque chose manque, la publication s'arrête et l'onglet **Actions** dit quoi corriger.

## Compteur de visites (GoatCounter) : désactivé
Le fondateur a choisi de ne pas compter les visites. Le code est en place mais n'envoie rien. Pour l'activer un jour :
- Sans cookie et sans donnée personnelle : aucun bandeau de consentement n'est nécessaire.
- Compte : visites, écoutes de chaque son (`ecoute-…`), clics WhatsApp, email, Instagram et YouTube (`clic-…`).
- Lecture des chiffres : https://CODE.goatcounter.com (CODE = le nom choisi à la création du compte).
- Réglage : dans GitHub, **Settings → Secrets and variables → Actions → onglet Variables**, variable `NEXT_PUBLIC_ANALYTICS_ID` = CODE. Ce n'est pas un secret. Sans cette variable, rien n'est compté.

## Discrétion
La page est marquée « ne pas indexer » : Google et les autres moteurs ne l'affichent pas. Elle n'a pas de plan du site (sitemap). Le fichier robots.txt laisse passer les robots, pour que WhatsApp puisse afficher l'aperçu du lien.

## Publier une nouvelle version
Chaque envoi sur la branche `main` publie le site automatiquement (2 à 3 minutes).
Suivi : onglet **Actions** du dépôt. Le numéro de version, en bas de la page, augmente à chaque publication.

## Revenir à la version précédente
Sur GitHub : onglet **Actions** → choisir l'ancienne publication réussie → **Re-run all jobs**.
Pour annuler un changement de façon durable : demander à Claude Code « annule le dernier changement sur main » (git revert).

## Pour les développeurs
- `npm install`, `npm run dev` (aperçu local), `npm run lint` (vérification), `npm run build` (site dans `out/`).
- Couleurs et polices : `src/app/globals.css`, reprises de `charte.md`.
