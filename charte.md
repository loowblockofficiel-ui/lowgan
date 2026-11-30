# Charte · Lowgan Ellsworth

Fichier préparé par La Fabrique. Place-le à la racine du dépôt, à côté de CLAUDE.md : chaque page et chaque écran du projet le respecte. Pour changer une règle, on modifie d'abord ce fichier.

## La marque en bref
Lowgan Ellsworth est un rappeur indépendant togolais basé à Lomé, avec des passages à Cotonou. Sa page s'adresse aux directeurs artistiques et aux structures qui cherchent des artistes à signer, comme Get Africa. Elle refuse le style vitrine de label, le bluff sur des morceaux pas finis et la liste interminable : peu de sons, bien choisis, présentés sans détour.

Personnalité : Brute, Authentique, Structurée, Stratégique, Spirituelle.

## Couleurs
| Nom | Code | Usage |
| --- | --- | --- |
| Noir profond | `#080808` | Fond principal de toutes les pages et du premier écran. Jamais pour du texte sur fond sombre. |
| Graphite | `#121212` | Fond des blocs, du lecteur audio et des cartes du coffre-fort pour les détacher du noir. Pas en grandes surfaces seules. |
| Or Bumpy | `#D4AF37` | Accent unique : boutons principaux, barre de progression et onde sonore du lecteur, filets fins, mots clés. Pas en texte long ni en grand aplat. |
| Blanc cassé | `#EDE8DC` | Texte courant et titres sur fond noir, bon contraste. Pas en fond de page. |
| Gris cendre | `#8A8A85` | Textes secondaires : lieu d'enregistrement, mentions de confidentialité, légendes. Jamais pour un bouton ou une information essentielle. |

Aucune autre couleur sans l'accord du fondateur. Pas de dégradé décoratif.

## Polices
- Titres : Anton
- Texte : Space Grotesk

Anton, condensée et massive, porte le nom comme une affiche de rue et sert de logo provisoire, tandis que Space Grotesk garde les textes nets et lisibles sur fond noir, même sur un petit téléphone.

Polices interdites : Inter, Poppins, Montserrat, Roboto.

## Mise en page
- Premier écran sur téléphone : le nom en Anton très grand, une phrase de présentation, une vraie photo plein cadre et un bouton or Écouter les extraits, rien d'autre.
- Une seule colonne, sections empilées dans l'ordre : Accueil, Sélection audio, Coffre-fort de sons, Parcours et styles, Contact. Grandes marges verticales, beaucoup de noir.
- Le lecteur audio vient très tôt et occupe toute la largeur : 3 ou 4 lignes (titre, style, lieu d'enregistrement) avec lecture en un toucher, sans crédit de beatmaker.
- Boutons rectangulaires aux angles droits, hauteur 52 px minimum, texte en capitales : un bouton WhatsApp et un bouton email toujours visibles dans la section Contact.
- Le coffre-fort se présente en simple texte et en liste de styles, sans lien de téléchargement : l'accès se fait par échange WhatsApp ou email, avec une mention de confidentialité juste sous le bouton.
- Densité faible : un message par écran, chaque titre en Anton, chaque paragraphe de 3 lignes au plus.

## Ton et textes
Tutoiement évité : on vouvoie les professionnels, avec des phrases courtes et franches, en français. Ton sûr de lui mais jamais vantard, sans jargon de marketing. On dit ce qui est prêt, ce qui est en cours, et on ne promet rien d'autre.

On écrit :
- Lowgan Ellsworth. Rappeur indépendant, Lomé. Écoutez, puis dites-moi ce que vous en pensez.
- 4 extraits à écouter maintenant. Le reste est en cours de tri et de mixage.
- Un coffre-fort de plus de 60 sons enregistrés. On le parcourt ensemble après un premier échange.
- Écrire sur WhatsApp
- Vos coordonnées servent uniquement à vous répondre. Elles ne sont ni revendues ni partagées.

On n'écrit pas :
- Mixtape ou projet de X titres
- Tous les sons sont finalisés et prêts à sortir
- Futur numéro un, révolution du rap africain
- Merci de considérer ma candidature
- Tout nom de beatmaker ou de producteur sur un extrait

## Animation
Niveau choisi par le fondateur : « Site immersif ».

Le mouvement reste sobre : il révèle les blocs au rythme du défilement et rend l'écoute vivante, comme un signal qui passe. Rien ne bouge sans raison, et tout s'arrête si le visiteur a demandé de réduire les animations.

Moments animés :
- Apparition des blocs au défilement : chaque section monte de 16 px en fondu en 0,5 s quand elle entre à l'écran, pour guider la lecture.
- Photo plein écran révélée au défilement : sur l'accueil, la vraie photo de l'artiste passe de sombre à pleine lumière pendant qu'on descend, pour faire sentir le visage derrière les sons.
- Onde sonore du lecteur : pendant l'écoute d'un extrait, de fines barres or suivent le rythme du son, pour montrer que l'extrait joue.
- Barre de progression or sous chaque extrait : elle avance avec la lecture en continu, et le visiteur sait combien il reste.
- Retour des boutons : léger éclaircissement de l'or en 0,2 s au toucher ou au survol, pour confirmer le geste.

Ajouts décidés par le fondateur le 30/11/2026 (« site animé du début à la fin, simple à parcourir au téléphone ») :
- Barre de navigation en bas de l'écran (Sons, Coffre, Parcours, Contact) : elle monte quand on quitte l'accueil, et un repère or glisse sous la section où l'on se trouve, pour savoir où l'on est et y aller d'un pouce.
- Mini-lecteur collant : quand un son joue et qu'on descend, une barre compacte (titre, pause, progression) reste au-dessus de la navigation, pour continuer à écouter en lisant.
- Fil de lecture de la page : un filet or très fin en haut de l'écran avance avec le défilement, pour savoir où l'on en est.
- Titres révélés : chaque grand titre en Anton monte d'un trait depuis une ligne invisible quand il arrive à l'écran.
- Éléments en cascade : sons, paragraphes, styles et boutons apparaissent l'un après l'autre (16 à 24 px, fondu, 0,5 s, décalage 0,08 s).
- Photos dévoilées : un rideau noir glisse vers le haut et découvre la photo, qui se pose doucement.
- Filet or du coffre-fort : il se trace de gauche à droite à l'arrivée sur la section.
- Matrice d'Œil de lune : à l'ouverture des paroles, les colonnes du séparateur tombent en place une seule fois.
Le moment immersif reste unique : l'accueil cinéma.

Outil : GSAP avec ScrollTrigger (paquet npm « gsap », gratuit).
- C'est la seule bibliothèque d'animation du site, retenue parce que le moment immersif avance avec le défilement. Le CSS du navigateur reste préférable pour les transitions simples.
- Avant la première animation, demande au fondateur d'installer le mode d'emploi officiel de GSAP : dans Claude Code, /plugin marketplace add greensock/gsap-skills (ou, dans le terminal du dépôt, npx skills add https://github.com/greensock/gsap-skills). Si ce n'est pas possible, lis la documentation de gsap.com avant d'écrire.
- N'utilise ni ScrollSmoother ni aucun défilement adouci.
- Exception : une animation dessinée dans Rive (logo, mascotte) n'entre dans le projet que si le fondateur la demande. Annonce d'abord le coût de l'abonnement et le poids du lecteur, et garde-la hors du premier écran sur téléphone.

Moment immersif : film au défilement, un seul pour tout le site.
Outil du moment immersif : une suite d'images dessinée dans un canvas, avancée par GSAP avec ScrollTrigger.
- Le film vient d'une vidéo filmée par le fondateur. Découpe-la en images avec ffmpeg et range-les dans le dépôt : 60 à 120 images en WebP.
- Dessine l'image courante dans un canvas, avancée par ScrollTrigger (scrub). La première image sert d'image fixe ; les autres se chargent après le contenu.
- Prépare deux largeurs d'images : une pour le téléphone, une pour l'écran large. Un téléphone ne télécharge jamais la grande.
- N'installe aucune autre bibliothèque pour le film.

Règles :
- Chaque animation aide à comprendre ou à guider. Aucune n'est là pour décorer.
- Tout le contenu se lit sans attendre : rien d'essentiel n'apparaît seulement au défilement ou à la fin d'une animation.
- Quand l'appareil demande moins de mouvement (prefers-reduced-motion), toutes les animations se coupent.
- Anime seulement la position, l'échelle et l'opacité (transform, opacity). Si un téléphone d'entrée de gamme saccade, on retire l'animation.
- Durées courtes : 150 à 400 ms pour l'interface. Aucune boucle sans fin, hors indicateur de chargement.
- Construis d'abord le site complet sans animation ni immersion. Ajoute ensuite les animations, puis le moment immersif, chacun dans une étape à part validée par le fondateur.
- Une seule bibliothèque d'animation pour tout le site, chargée après le contenu.
- Un seul moment immersif pour tout le site : celui de la charte. C'est la seule exception à la règle « position, échelle, opacité ». Le reste du site suit les règles d'un site animé.
- Une image fixe tient la place du moment immersif dès le premier affichage. L'immersion se charge après le contenu, quand le visiteur arrive dessus ou la touche, jamais avant.
- L'image fixe reste à la place de l'immersion quand l'appareil demande moins de mouvement (prefers-reduced-motion), économise les données (Save-Data) ou ne peut pas l'afficher. Tout le contenu se lit sans l'immersion.
- Tout est servi depuis le dépôt : bibliothèques, décodeurs, images, vidéos et modèles. Aucun fichier ne vient d'un serveur tiers.
- Avant de construire le moment immersif, annonce son poids au fondateur (code et matière). Mesure ensuite le poids de la page avant et après, et donne les deux chiffres.
- Le fondateur essaie le moment immersif sur un téléphone d'entrée de gamme avant de le valider. S'il saccade, allège la matière ou garde l'image fixe.

Interdits d'animation :
- Particules flottantes, fond dégradé animé, texte qui se tape tout seul, curseur personnalisé.
- Parallaxe sur toute la page et défilement détourné ou adouci (Lenis, ScrollSmoother) : la page défile toujours à la vitesse du doigt.
- Scènes et effets hébergés chez un tiers (Spline, Unicorn Studio) et animations de banque (LottieFiles) : tout le mouvement est écrit dans le dépôt.

## Photos et images
Vraies photos de l'artiste, prises à Lomé ou Cotonou : rue, nuit, lumière naturelle ou d'une lampe, cadrage serré, regard direct. Noir et blanc ou couleurs désaturées, fort contraste, grain assumé. Pas de retouche lisse ni de décor de studio blanc. Aucune image ou logo Marvel : l'origine du nom (Logan, Bumpy Johnson) se dit en texte.

Au moment du dossier : « J'ai de vraies photos ».

Photos à faire avant le lancement :
- [ ] Portrait serré de face, regard direct, lumière latérale, fond sombre, pour l'accueil plein écran
- [ ] Portrait de profil en rue à la tombée de la nuit à Lomé
- [ ] Plan mi-corps, mains visibles, en studio ou à la maison avec casque autour du cou
- [ ] Photo en train d'enregistrer au micro, éclairage faible
- [ ] Détail des mains ou du carnet de textes, cahier ouvert
- [ ] Plan large dans un quartier d'Adidogome, silhouette marchant
- [ ] Photo verticale pour le partage WhatsApp (1200 x 630 px en recadrage horizontal aussi), visage centré
- [ ] 3 photos fortes retenues parmi toutes celles-ci : portrait, rue, studio

Tant qu'une photo manque, mets un emplacement gris marqué « PHOTO À FOURNIR », jamais une image de banque ni une image générée.

## Logo
Au moment du dossier : « Logo à créer ».

Pas de logo dessiné pour l'instant : le nom LOWGAN ELLSWORTH écrit en Anton, en capitales, blanc cassé sur fond noir, sert de logo provisoire. Garde une marge égale à la hauteur d'un L autour du nom, taille minimale 120 px de large à l'écran. Le filet or peut souligner le nom, jamais le remplacer. Un vrai logo ne sera fait que si le premier retour des professionnels est positif.

## Interdits
- Les polices Inter, Poppins, Montserrat et Roboto.
- Les dégradés violet-bleu, le verre dépoli et les halos néon.
- La page « héros + 3 cartes + témoignages ».
- Les emoji comme icônes.
- Les images de banque ou générées par IA pour montrer des personnes.
- Aucune image, aucun logo ni aucun visuel Marvel ou Wolverine : l'origine du nom se raconte en texte seulement
- Aucun crédit de beatmaker ou de producteur affiché sur les extraits
- Aucun effet de gangster de film : fumée, chaînes en or, billets, armes, pour ne pas tomber dans le cliché du rap
- Aucun compteur de sons promis, ni mention de mixtape ou de morceaux tous finalisés
- Aucune mention de l'ancien nom de rap Dravol sur la page

## Contrôle anti « look IA »
À vérifier avant de montrer un écran au fondateur :

- [ ] En trois secondes, on comprend de quel métier et de quel lieu il s'agit, sans lire le logo.
- [ ] Les photos montrent le vrai lieu, les vrais produits et la vraie équipe.
- [ ] Seules les polices de la charte sont chargées, et aucune police interdite.
- [ ] Aucune couleur hors de la palette, aucun dégradé décoratif.
- [ ] Les textes parlent comme la marque, sans formule creuse (« Révolutionnez… », « Bienvenue sur notre site »).
- [ ] Les icônes viennent d'une seule famille, sans emoji.
- [ ] La page ne suit pas le gabarit « héros + 3 cartes + témoignages ».
- [ ] Les seules animations sont celles de la charte, et la page reste fluide sur un téléphone d'entrée de gamme.
