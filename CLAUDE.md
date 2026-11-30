# Lowgan Ellsworth : landing page statique

## Démarrage : à lire en premier
Ce fichier a été préparé par La Fabrique. Le fondateur n'est pas développeur : parle-lui en français simple, sans jargon.

1. Au premier lancement (dépôt vide ou presque), n'écris aucun code. Lis tout ce fichier, puis présente au fondateur ton plan de construction :
   - les étapes numérotées dans l'ordre où tu vas les faire, en commençant par ce qu'il pourra voir et tester le plus vite (le site si c'est un site, l'application si c'est une app) ;
   - pour chaque étape : ce que tu vas construire, ce qu'il pourra voir ou tester à la fin, et ce dont tu as besoin de lui (compte à créer, clé à placer dans les variables d'environnement, choix à faire) ;
   - les questions encore ouvertes, avec ta recommandation.
2. Termine par : « Réponds go pour que je commence l'étape 1. » Attends ce go avant de coder.
3. Après le go, avance une étape à la fois. À la fin de chaque étape, dis en quelques lignes ce qui est fait, comment le voir, ce qu'il doit faire de son côté, puis demande le go pour l'étape suivante.
4. Ne lui demande jamais de coller une clé secrète dans la conversation : il la place lui-même dans .env.local ou dans les variables d'environnement de l'hébergeur.
5. Ne refais pas d'étude de marché ni de plan business : ils sont déjà faits et résumés ci-dessous. Ton travail est de construire.
6. Les choix listés dans « Décisions validées » sont tranchés par le fondateur, et les « Informations pratiques » (numéros, adresse, liens…) sont à utiliser telles quelles : ne les redemande pas. Ne pose de question que sur ce qui ne peut pas être connu d'avance (accès, clés, comptes à ouvrir), et seulement au moment où l'étape en a besoin.
7. Les « Règles M² » ci-dessous passent avant le reste de ce fichier. Si une instruction plus bas les contredit, suis les règles et dis-le au fondateur dans ton plan.

## Règles M² : à respecter dans tout le projet
Ces règles viennent de la méthode M² (Main & Machine) : la machine construit, la main règle. Elles évitent des erreurs déjà commises sur un projet précédent. Celles qui parlent du SI (l'outil interne de l'entreprise) ou de la base de données s'appliquent dès que le projet en a un.

### Séparation et discrétion
- Le site vitrine et le SI sont deux dépôts et deux adresses : le site sur le domaine principal, le SI sur si.<domaine>. Le site ne contient aucun lien vers le SI et ne charge jamais son code. Ce dépôt n'en contient qu'un des deux : si le plan ci-dessous mélange les deux, propose la séparation au fondateur dans ton plan de démarrage, avant de coder.
- Le dépôt du SI est privé. Le SI est en noindex, absent de robots.txt et du sitemap, et sa page d'accueil est la connexion.
- Aucun fichier interne (cachet, mémos, procédures, pièces d'identité, exports) dans un dépôt ou sur un hébergement public.

### La main règle, pas le code
- Aucun prix, formule, plafond, horaire, numéro, prénom ou texte de message dans le code. Tout va dans les réglages et se modifie depuis l'écran Réglages du SI, réservé à la direction.
- Une formule, un rôle ou une catégorie est un enregistrement avec un identifiant, jamais un texte recopié et comparé.
- Le nom de l'entreprise et la liste des rôles sont des réglages.
- L'entreprise tourne sans IA : aucune fonction du quotidien ne dépend d'un appel à un modèle.

### Tableau de bord
- Le SI s'ouvre toujours sur un tableau de bord : c'est le premier écran après la connexion, dès la première version, jamais une liste brute ni l'éditeur de la base. Un SI sans tableau de bord n'est pas livré.
- Il montre l'activité du jour, de la semaine et du mois en un coup d'œil : l'argent encaissé et l'argent attendu, les ventes ou prestations, les nouveaux clients, et ce qui demande une action (impayés, demandes sans réponse, retards). Tire les indicateurs du parcours client et des chiffres du dossier, et propose leur liste au fondateur dans ton plan de démarrage.
- La direction voit tout. Chaque autre rôle voit le tableau de bord de son propre travail.
- Chaque chiffre est calculé depuis la base, sans IA, et mène en un clic à la liste qui l'explique. Le tableau de bord se lit sur un téléphone.
- Un bouton « Réunion » est en haut du tableau de bord : il ouvre le lien de réunion de l'équipe dans un nouvel onglet. Ce lien (Google Meet, ou appel de groupe WhatsApp) est un réglage que la direction modifie depuis l'écran Réglages, jamais écrit dans le code ; la direction peut en nommer plusieurs (« Équipe », « Direction »). Sans lien réglé, le bouton n'est pas affiché. C'est un simple lien : aucune connexion à l'API de Google, aucun compte de service.

### Base de données
- Toute modification de la base passe par une migration enregistrée dans le dépôt. Jamais de changement direct dans l'éditeur SQL.
- RLS sur chaque table. Retire au rôle anonyme les droits par défaut : il garde seulement l'ajout sur les tables des formulaires publics.
- Les actions sensibles (argent, comptes, annulations) passent par des fonctions qui vérifient le rôle. Les fonctions internes restent dans un schéma privé, sans droit d'exécution pour le public.
- Chaque rôle ne voit que ce qu'il utilise.
- Les formulaires publics passent par une fonction serveur avec captcha et limite par numéro.

### Comptes et sécurité
- Pas d'inscription libre : la direction crée les comptes. La protection contre les mots de passe piratés est activée.
- Jamais de clé secrète dans le code, le dépôt ou la conversation.
- Aucune fonction ni page de test en production.

### Code et maintenance
- Le code est découpé : le socle commun d'un côté, le métier du client de l'autre.
- La version change automatiquement à chaque publication.
- Le README et ce CLAUDE.md sont mis à jour dans le même envoi que le code qu'ils décrivent.
- Des tests automatiques couvrent les règles d'argent : prix, reçus, remises.

### Données personnelles
- Chaque donnée personnelle a une durée de conservation écrite. Les copies temporaires sont supprimées dès qu'elles ont servi.
- Aucune donnée personnelle n'est envoyée à un service extérieur sans que le client le sache.

### Design
- Suis la charte du dépôt (charte.md, à la racine). Si le fichier manque, demande-le au fondateur avant tout travail de design : il le télécharge depuis La Fabrique.
- Les animations suivent la section « Animation » de la charte : les outils qu'elle nomme et aucun autre, jamais décoratives, coupées quand l'appareil demande moins de mouvement, fluides sur un téléphone d'entrée de gamme. Si la charte prévoit un moment immersif, il n'y en a qu'un, construit dans une étape à part, derrière une image fixe.
- Avant de montrer un écran, passe le contrôle anti « look IA » de la charte.
- Interdits :
  - Les polices Inter, Poppins, Montserrat et Roboto.
  - Les dégradés violet-bleu, le verre dépoli et les halos néon.
  - La page « héros + 3 cartes + témoignages ».
  - Les emoji comme icônes.
  - Les images de banque ou générées par IA pour montrer des personnes.

### Avant la mise en ligne du site public
Passe ce contrôle et donne le résultat au fondateur, point par point. Il ne concerne pas le SI, qui reste hors des moteurs de recherche.
- Trouvable : chaque page a son titre et sa description ; le site a un sitemap, un robots.txt et les données structurées de l'entreprise (nom, adresse, téléphone, horaires). Le nom, l'adresse et le numéro sont écrits partout de la même façon. Rappelle au fondateur de créer ou de mettre à jour la fiche Google de l'entreprise avec ces mêmes informations.
- Bien partagé : chaque page a une image et un texte d'aperçu. Demande au fondateur d'envoyer le lien sur WhatsApp : l'aperçu montre le nom, une phrase claire et une vraie photo.
- Léger : photos redimensionnées, compressées dans un format récent et chargées seulement quand elles arrivent à l'écran ; aucune police ni bibliothèque inutile. Vise moins de 1 Mo pour le premier affichage de la page d'accueil, mesure-le et donne le chiffre. Demande au fondateur d'ouvrir le site sur un téléphone d'entrée de gamme, en données mobiles.
- Mesuré : le site compte les visites et les clics sur les boutons de contact (WhatsApp, appel, formulaire) avec un outil sans cookie ni donnée personnelle, et le fondateur sait où lire ces chiffres. Si le dossier ne prévoit pas d'outil, propose le plus simple.
- Lisible par tous : contraste d'au moins 4,5 pour 1 entre le texte et le fond, texte courant d'au moins 16 px, boutons d'au moins 44 px de haut, une description pour chaque image, tout le site utilisable au clavier et avec le texte agrandi.

### Mise en ligne et suivi
- La mise en ligne est décidée par le responsable du projet, nommé dans les « Informations pratiques » (« Responsable de la mise en ligne »). S'il n'y figure pas, c'est le fondateur : demande-lui de le confirmer. Les aperçus de travail restent libres. Avant de brancher le nom de domaine ou d'annoncer le site, donne au responsable le résultat du contrôle ci-dessus et attends son accord.
- Les alertes arrivent à l'adresse donnée dans les « Informations pratiques » (« Adresse email pour les alertes du site »). Si elle manque, demande-la au fondateur. Fais-y envoyer les échecs de publication, les rappels de renouvellement du nom de domaine et une surveillance qui prévient quand le site ne répond plus.
- Note dans le README où sont le nom de domaine, l'hébergement et la base de données, au nom de qui, et la date de renouvellement du domaine. Jamais de mot de passe.
- Écris dans le README comment publier une nouvelle version et comment revenir à la précédente, pour que le projet puisse être repris sans toi.
- Si le projet n'a pas de SI, regroupe ce qui change souvent (prix, horaires, numéros, photos) dans un seul fichier de contenu, séparé des pages, et montre au responsable comment le modifier.

## Décisions validées (ne pas redemander)
- Fichiers audio : Dans le dépôt GitHub, MP3 compressés
- Langue du site : Français seulement
- Texte du bouton WhatsApp : Bonjour Lowgan, j'ai écouté vos extraits.
- Compteur de visites : GoatCounter
- Phrase d'accroche : Claude Code propose trois versions à choisir
- Photos fournies : Avant l'étape 2, en JPG
- Contact@gafrica.co, adresse exposée sur l'Instagram de Get Africa, est utilisée comme contact général (pas comme canal de soumission confirmé) et sera doublée d'un message Instagram direct au compte de Get Africa.
- Le compte Instagram feuneu_, présenté comme la personne qui lance le projet Get Africa, est retenu comme piste de contact humain à confirmer, à approcher par un DM court et personnel avec le lien de la page.
- SpongeProductions, qui a clipé le premier artiste signé par Get Africa (peut-être à titre indépendant, mais en lien avec le patron de Get Africa), est approchée en priorité par un DM citant son clip et demandant un avis sincère sur 3 sons, sans demander de recommandation d'emblée.
- Le nom de domaine retenu est lowganellsworth.africa, au nom de l'artiste, car la page sert à se présenter à une structure qui cherche des artistes africains ; le fondateur vérifie la disponibilité et le prix avant achat. L'ancien domaine avec apostrophe est abandonné.
- Sur la page, aucun crédit de beatmaker ou de producteur n'est affiché : chaque extrait montre seulement son titre, son style et son lieu d'enregistrement.
- Les extraits envoyés sont uniquement des sons déjà prêts, sur des instrus achetées avec licence ; le fondateur conserve la preuve de licence de chaque instru.
- Le MVP est une landing page statique sans base de données ni outil interne : textes dans un seul fichier de contenu, lecteur audio, boutons WhatsApp et email, mesure simple.
- Les animations sont ajoutées en dernière étape, après un site complet qui fonctionne, avec un seul moment immersif léger (photo plein écran révélée au défilement et onde sonore du lecteur), sans vidéo lourde, et respectant la préférence « réduire les animations ».
- Le site n'a aucun moyen de paiement, aucun prix et aucune vente : Stripe, la vente à l'unité et l'objectif de 100 clients payants sont abandonnés. L'objectif réel est une réponse de Get Africa et au moins 5 professionnels qui écoutent les extraits.
- Le numéro +228 99 08 74 74 est aussi le numéro WhatsApp de l'artiste : le bouton WhatsApp de la page ouvre une conversation sur ce numéro.
- L'ancien nom de rap Dravol est laissé de côté et n'apparaît pas sur la page.
- Risque accepté : le fondateur ajoutera lui-même les liens Instagram Loowblock et des 3 clips YouTube dans le fichier de contenu ; il surveillera qu'aucun bouton ne reste vide avant d'envoyer le lien à Get Africa.
- La page est construite par le fondateur avec Claude Code : le fondateur ne code pas lui-même et fournit les contenus (sons, photos, logo provisoire, liens, contacts).
- Risque accepté : la porte d'entrée chez Get Africa reste à confirmer ; le fondateur surveillera qu'avant l'envoi du lien il a au moins 5 comptes réels listés (nom + canal), dont feuneu_ et SpongeProductions.

- Sélection audio : 5 sons sur la page (choix du fondateur, au lieu de 3 ou 4) : Loowblock, La Mue, Marché biface, Garrett Morgan, Œil de lune, tous enregistrés au Hustler Fabrik Studio, Lomé. Chaque son a une cover graphique (public/covers) et un bouton « Lire le texte » (paroles corrigées dans content/paroles.ts).
- Paroles : « Voldra » reste dans les paroles affichées de Loowblock (choix du fondateur). La note « David Icke » d'Œil de lune n'est pas affichée.
- Diffusion : la page n'est envoyée qu'à quelques contacts de Get Africa ; elle n'est pas indexée par les moteurs de recherche (balise noindex, sans sitemap ; robots.txt ouvert pour l'aperçu WhatsApp). Le contrôle « Trouvable » des Règles M² est remplacé par ce choix.

- Publication : les corrections et ajouts demandés par le fondateur sont publiés directement sur main, sans lui redemander « publie » (consigne du fondateur, 30/11/2026). Restent soumis à son accord : le branchement du nom de domaine et l'annonce du site (Règles M²).

- Œil de lune : séparateur fixe « matrice » dans les paroles (aucun mouvement). Idée du fondateur à rediscuter à l'étape des animations : un effet « matrice » court, joué une fois à l'ouverture des paroles, coupé si l'appareil demande moins de mouvement (demande une modification de la charte).

- Compteur de visites : d'abord écarté, puis demandé par le fondateur (30/11/2026) pour savoir si ses contacts ont ouvert la page. GoatCounter, sans cookie. Liens par contact : ?de=<mot> (ex. ?de=getafrica), ajouté aux visites et aux écoutes. Actif dès que NEXT_PUBLIC_ANALYTICS_ID est renseigné.

- Moment immersif (choix du fondateur, 30/11/2026) : « accueil cinéma ». La photo d'accueil occupe tout l'écran, reste en place pendant un court défilement (pin ScrollTrigger, +70 %), passe de l'ombre (voile 0,82) à la lumière (0,4) et se rapproche (échelle 1 → 1,12). Le nom et les textes sont lisibles dès le départ. Image fixe si l'appareil demande moins de mouvement ou économise les données. Le « film au défilement » de la charte pourra le remplacer si le fondateur envoie une vidéo.

- Site animé du début à la fin (demande du fondateur, 30/11/2026) : navigation en bas de l'écran, mini-lecteur collant, fil de lecture, titres révélés, cascade, photos dévoilées, filets du coffre-fort, matrice animée d'Œil de lune. Liste ajoutée à charte.md (section Animation). Ordinateur : accueil en deux colonnes (nom à gauche, photo à droite) et sections en deux colonnes.

- Alertes du site (surveillance, échecs de publication) : le fondateur n'en veut pas (30/11/2026), le site étant très simple. Une publication ratée laisse en ligne la version précédente. Le renouvellement du domaine se gère chez Namecheap.

- Orthographe : la structure s'écrit « Guett Africa » (compte Instagram @guettafrica). Les premiers messages envoyés disaient « Get Africa » ; le fondateur ne les renvoie pas. Utiliser « Guett Africa » dans tous les nouveaux messages. Contacts : contact@gafrica.co (email déjà envoyé), DM @guettafrica, feuneu_, SpongeProductions, merlo67_off (manager @guettafrica). Liens personnels : ?de=getafrica, ?de=feuneu, ?de=sponge, ?de=merlo.

## Informations pratiques (à utiliser telles quelles)
- Numéro WhatsApp du bouton : +22899087474
- Email de contact : Loowblock.officiel@gmail.com
- Nom commercial affiché : Lowgan Ellsworth
- Lieu affiché : Lomé, Adidogome
- Lien Instagram : https://www.instagram.com/loowblock?lqvp=d2VtMGJ2eHp3dXV0
- Liens des 3 clips YouTube : https://youtu.be/c3LDSTQUfWE?si=mkIMk5hVgBiIUSr0

https://youtu.be/Xl-WKQB4V-8?feature=shared

https://youtu.be/uEn0PTvt_Hk?feature=shared



Sa c'est mon ancien blaze DRAVOL :

https://youtu.be/pD-s-NUnItg?si=QrVqrl39wxaAfWE7

https://youtu.be/n4CMk21s9SE?si=tuaVSxgFudSn3WVB
- Nom de domaine : lowganellsworth.africa
- Responsable de la mise en ligne : Lowgan Ellsworth
- Adresse email pour les alertes du site : loowblock.officiel@gmail.com

## Vision et périmètre du MVP
Page de présentation sombre et directe de l'artiste Lowgan Ellsworth (Lomé, Togo), à envoyer à Get Africa et à des professionnels qui cherchent des artistes. Objectif : une réponse de Get Africa et au moins 5 professionnels qui écoutent les extraits en 4 semaines.

Contenu de la page, dans cet ordre : Accueil, Sélection audio (3 ou 4 sons prêts), Coffre-fort de sons (plus de 60 sons enregistrés, en cours de tri et de mixage, présentation seulement), Parcours et styles, Contact.

Hors périmètre : paiement, prix, Stripe, vente, comptes, base de données, outil interne, mixtape, nombre figé de titres, crédit de beatmaker ou de producteur, ancien nom de rap Dravol, image ou logo Marvel.

Règles de contenu :
- Écris tout en français, avec vouvoiement des professionnels, phrases courtes et franches.
- Dis ce qui est prêt et ce qui est en cours. Ne promets rien d'autre.
- Chaque extrait affiche seulement titre, style et lieu d'enregistrement.
- Le coffre-fort est une simple présentation avec boutons WhatsApp et email. Le dossier est partagé à la main après échange. Affiche une mention de confidentialité.
- Cite l'origine du nom (Logan, gimmick Loow, Ellsworth Raymond Johnson dit Bumpy Johnson) en texte seulement.
- Toute donnée de contact reste dans le fichier de contenu. Ne mets aucun faux chiffre, aucun faux partenaire.

## Fonctionnement interne
Rôle unique : Kodjo Arnold Assimado, responsable du projet et de la mise en ligne. Il fournit les contenus, valide la mise en ligne, reçoit les alertes du site et répond aux messages. Il modifie tous les textes, liens et contacts dans le fichier de contenu (réglage unique) avec Claude Code. Il n'y a pas d'outil interne, pas de tableau de bord ni d'écran Réglages dans ce MVP : le fichier content/site.ts tient lieu de réglages.

Parcours du contact (hypothèse à valider) :
1. Le fondateur envoie le lien par message direct ou email.
2. Le professionnel écoute les extraits.
3. Il écrit sur WhatsApp ou par email.
4. Le fondateur échange et comprend ce qu'il cherche.
5. Il partage à la main un dossier protégé.
6. Il relance une seule fois après 7 jours sans réponse.

Indicateurs suivis (compteur de visites) : visites, écoutes lancées par extrait, clics WhatsApp, clics email, clics Instagram et YouTube.

## Stack
- Next.js (TypeScript) en export statique (`output: 'export'`), pas de rendu serveur, pas de clé secrète.
- Hébergement : GitHub Pages, déployé par GitHub Actions, domaine lowganellsworth.africa via fichier CNAME (adresse provisoire GitHub Pages tant que le domaine n'est pas actif).
- Design : suis charte.md à la racine du dépôt. Ne redéfinis ni couleurs, ni polices, ni animations ailleurs.
- Aucune base de données, aucune authentification.
- Mesure : outil de mesure gratuit sans cookie, ajouté par script.

## Arborescence
```
.
├── CLAUDE.md
├── charte.md
├── CNAME
├── next.config.js
├── package.json
├── content/
│   └── site.ts          # tous les textes, liens, contacts, sons, mentions
├── public/
│   ├── audio/           # MP3 des 3 ou 4 extraits
│   ├── photos/          # 3 photos fortes optimisées
│   └── og-image.jpg     # image de partage WhatsApp
├── src/
│   ├── app/             # layout et page unique
│   ├── components/      # Hero, AudioPlayer, Vault, Journey, Contact
│   └── lib/             # mesure, liens WhatsApp
└── .github/workflows/deploy.yml
```

## Variables d'environnement
Aucune clé secrète. Une seule variable publique :
- `NEXT_PUBLIC_ANALYTICS_ID` : identifiant du compteur de visites (public par nature).
Le numéro WhatsApp, l'email et les liens se trouvent dans content/site.ts, pas dans l'environnement.

## Conventions
- Crée une branche par étape : `feat/<nom>`, puis fusionne dans main quand le fondateur valide.
- Commits réguliers, en Conventional Commits : `feat:`, `fix:`, `chore:`, `docs:`.
- TypeScript strict, composants courts, un fichier par composant.
- Aucun texte, prix, numéro, lien ou message en dur dans les composants : tout vient de content/site.ts.
- Accessibilité : contraste lisible, texte alternatif sur les photos, boutons de 48 px minimum, navigation au clavier.

## Plan d'exécution

### Étape 1 : site complet visible et déployé
Construis la page complète, sans animation, avec le contenu provisoire dans content/site.ts, les 5 sections, les boutons WhatsApp (+228 99 08 74 74) et email (Loowblock.officiel@gmail.com), le nom en Anton comme logo provisoire. Déploie sur l'adresse GitHub Pages provisoire.
Vérifiable : le fondateur ouvre le lien sur son téléphone et voit les 5 sections.
Besoin du fondateur : compte GitHub, dépôt créé, accès à GitHub Pages.

### Étape 2 : contenus réels et lecteur audio
Intègre les 3 ou 4 sons prêts (titre, style, lieu), les 3 photos fortes, les textes du parcours, les six styles, l'origine du nom et la mention de confidentialité du coffre-fort. Un seul extrait joue à la fois.
Vérifiable : chaque extrait se lance, se met en pause et affiche seulement titre, style et lieu.
Besoin du fondateur : MP3 finaux, photos, textes validés, preuve de licence conservée de son côté.

### Étape 3 : liens, mesure et partage
Ajoute les liens Instagram Loowblock et des 3 clips YouTube dans content/site.ts. Un lien vide n'affiche pas son bouton et fait échouer le build. Ajoute la mesure (visites, écoutes, clics de contact), les balises de partage (titre, description, image) et un fichier robots et sitemap.
Vérifiable : aperçu correct d'un lien collé dans WhatsApp, et aucun bouton vide.
Besoin du fondateur : liens réels, compte de mesure, texte de description.

### Étape 4 : domaine
Ajoute le fichier CNAME lowganellsworth.africa, configure GitHub Pages avec HTTPS et indique au fondateur les enregistrements DNS à créer.
Vérifiable : https://lowganellsworth.africa s'ouvre.
Besoin du fondateur : domaine acheté, accès au DNS.

### Étape 5 : animations (dernière étape)
Après validation du site complet, ajoute les animations décrites dans charte.md : apparition des blocs au défilement, onde sonore et barre de progression du lecteur, un seul moment immersif léger (photo plein écran révélée au défilement, sans vidéo). Respecte la préférence « réduire les animations » du système.
Vérifiable : le site fonctionne identique avec animations désactivées, fluide sur un téléphone d'entrée de gamme.
Besoin du fondateur : choix de la photo plein écran.

### Étape 6 : mise en ligne
Suis le contrôle avant mise en ligne et le suivi des Règles M² (trouvable sur Google, bien partagé sur WhatsApp, léger sur un téléphone d'entrée de gamme, visites et clics mesurés, lisible par tous). Mets en ligne avec l'accord du responsable (Kodjo Arnold Assimado).
Vérifiable : toutes les cases du contrôle sont cochées et le lien est envoyé.
Besoin du fondateur : accord écrit, alertes du site reçues par lui.

## Commandes
- `npm install` : installe les dépendances.
- `npm run dev` : serveur local.
- `npm run lint` : vérifie le code (vérification TypeScript, `tsc --noEmit`).
- `npm test` : vérifie le contenu (scripts/verifier-contenu.ts) : liens non vides, fichiers présents, aucun « à fournir ». Lancé avant chaque publication.
- `npm run build` : génère le site statique dans `out/`.

## Sécurité
- Aucune clé secrète dans le code ni côté client.
- Aucun fichier de preuve de licence ni dossier du coffre-fort dans le dépôt.
- Les 60 sons du coffre-fort ne sont jamais publiés sur le site : seul un dossier protégé est partagé à la main.
- Les numéros et emails affichés sont ceux validés par le fondateur.
