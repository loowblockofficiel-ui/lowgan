// =====================================================================
// FICHIER DE CONTENU : le seul fichier à modifier pour changer le site.
// Textes, numéros, liens, sons, photos : tout est ici.
// Un champ vide ("") ou null = l'élément n'est pas affiché.
// Les éléments marqués "À FOURNIR" sont provisoires.
// =====================================================================

export type Photo = {
  /** Nom de la photo préparée dans public/photos, sans la fin, ex. "/photos/accueil" (fichiers accueil-640.webp et accueil-1080.webp). null = emplacement « PHOTO À FOURNIR ». */
  src: string | null;
  /** Description de la photo pour les personnes qui ne la voient pas. */
  alt: string;
  /** true = photo déjà retouchée aux couleurs du site : la page ne la désature pas une seconde fois. */
  couleur?: boolean;
};

export type Extrait = {
  id: string;
  titre: string;
  style: string;
  lieu: string;
  /** Chemin du MP3 dans public/audio, ex. "/audio/extrait-1.mp3". null = son à fournir. */
  fichier: string | null;
  /** Cover carrée dans public/covers, ex. "/covers/la-mue.webp". null = pas de cover. */
  cover: string | null;
};

export const site = {
  // ---------- Identité ----------
  nom: "Lowgan Ellsworth",
  lieu: "Lomé, Adidogome",
  metier: "Rappeur indépendant",

  // ---------- Contacts ----------
  contact: {
    whatsappNumero: "22899087474", // sans + ni espaces, pour le lien WhatsApp
    whatsappAffiche: "+228 99 08 74 74",
    whatsappMessage: "Bonjour Lowgan, j'ai écouté vos extraits.",
    email: "loowblock.officiel@gmail.com",
    emailObjet: "Vos extraits",
  },

  // ---------- Liens ----------
  liens: {
    instagram: "https://www.instagram.com/loowblock?lqvp=d2VtMGJ2eHp3dXV0",
    youtube: [
      { titre: "Mauvais Rêve", url: "https://youtu.be/c3LDSTQUfWE?si=mkIMk5hVgBiIUSr0" },
      { titre: "RDL3", url: "https://youtu.be/Xl-WKQB4V-8?feature=shared" },
      { titre: "Mémoires", url: "https://youtu.be/uEn0PTvt_Hk?feature=shared" },
    ],
  },

  // ---------- Adresse du site (sans / à la fin) : à changer quand le domaine sera branché ----------
  url: "https://lowganellsworth.africa",

  // ---------- Page (titre de l'onglet, description, aperçu WhatsApp) ----------
  meta: {
    imagePartage: "/og-image.jpg",
    imagePartageAlt: "Lowgan Ellsworth, rappeur indépendant à Lomé",
    titre: "Lowgan Ellsworth · Rappeur indépendant, Lomé",
    description:
      "Lowgan Ellsworth, rappeur indépendant basé à Lomé. Écoutez les extraits, puis dites-moi ce que vous en pensez.",
  },

  // ---------- Navigation en bas de l'écran ----------
  navigation: {
    libelle: "Sections de la page",
    liens: [
      { id: "extraits", texte: "Sons" },
      { id: "coffre", texte: "Coffre" },
      { id: "parcours", texte: "Parcours" },
      { id: "contact", texte: "Contact" },
    ],
    miniLecteur: "Lecture en cours",
  },

  // ---------- Boutons (textes) ----------
  boutons: {
    ecouter: "Écouter les extraits",
    whatsapp: "Écrire sur WhatsApp",
    email: "Écrire par email",
    lecture: "Lire",
    pause: "Pause",
    sonAFournir: "Son à fournir",
    lireTexte: "Lire le texte",
    reculer: "−15 s",
    avancer: "+15 s",
    reculerLong: "Reculer de 15 secondes",
    avancerLong: "Avancer de 15 secondes",
    position: "Position dans le son",
    fermerTexte: "Fermer le texte",
  },

  // ---------- 1. Accueil ----------
  accueil: {
    accroche: "Écoutez, puis dites-moi ce que vous en pensez.",
    photo: { src: "/photos/accueil", alt: "Lowgan Ellsworth, capuche noire rabattue sur les yeux, au soleil dans une voiture", couleur: true } as Photo,
  },

  // ---------- 2. Sélection audio ----------
  extraits: {
    titre: "Les extraits",
    intro: "Cinq titres pour entrer dans mon univers. Certains ne sont pas encore mixés : écoutez l'écriture, la voix, l'énergie. Le reste de la palette vous attend dans le coffre-fort.",
    liste: [
      { id: "loowblock", titre: "Loowblock", style: "Rap hardcore", lieu: "Hustler Fabrik Studio, Lomé", fichier: "/audio/loowblock.mp3", cover: "/covers/loowblock.webp" },
      { id: "la-mue", titre: "La Mue", style: "Rap introspectif", lieu: "Hustler Fabrik Studio, Lomé", fichier: "/audio/la-mue.mp3", cover: "/covers/la-mue.webp" },
      { id: "marche-biface", titre: "Marché biface", style: "Rap souverain", lieu: "Hustler Fabrik Studio, Lomé", fichier: "/audio/marche-biface.mp3", cover: "/covers/marche-biface.webp" },
      { id: "garrett-morgan", titre: "Garrett Morgan", style: "Trap brut", lieu: "Hustler Fabrik Studio, Lomé", fichier: "/audio/gareth-morgan.mp3", cover: "/covers/garrett-morgan.webp" },
      { id: "oeil-de-lune", titre: "Œil de lune", style: "Rap conscient", lieu: "Hustler Fabrik Studio, Lomé", fichier: "/audio/oeil-de-lune.mp3", cover: "/covers/oeil-de-lune.webp" },
    ] as Extrait[],
  },

  // ---------- 3. Coffre-fort de sons ----------
  coffre: {
    titre: "Le coffre‑fort", // trait d'union insécable : « coffre-fort » ne se coupe pas
    texte: "Un coffre-fort de plus de 60 sons enregistrés. On le parcourt ensemble après un premier échange.",
    statut: "En cours de tri et de mixage. Rien n'est publié ici.",
    confidentialite:
      "Le dossier complet vous est envoyé personnellement, après un premier échange. Il reste confidentiel. Vos coordonnées servent uniquement à vous répondre. Elles ne sont ni revendues ni partagées.",
  },

  // ---------- 4. Parcours et styles ----------
  parcours: {
    titre: "Parcours",
    paragraphes: [
      "Parti du continent à 6 ans, revenu à 22. Aujourd'hui basé à Lomé, à Adidogomé, avec des passages à Cotonou.",
      "Rappeur indépendant. J'écris sur ce que j'ai vécu : la rue, l'exil, le retour, et une Afrique qui se tient debout.",
      "Plus de 60 sons enregistrés.",
    ],
    origineTitre: "Le nom",
    origine: [
      "Lowgan, pour Logan, avec le « Loow » qui me suit depuis le début.",
      "Ellsworth, pour Ellsworth Raymond Johnson, dit Bumpy Johnson.",
    ],
    stylesTitre: "Styles",
    styles: ["Rap hardcore", "Rap introspectif", "Rap mélancolique", "Rap conscient", "Trap brut", "Rap souverain", "Drill"],
    photo: { src: "/photos/parcours", alt: "Lowgan Ellsworth en tenue jaune brodée, assis à la portière d'un véhicule noir, cagoule noire et lunettes dorées", couleur: true } as Photo,
  },

  // ---------- 5. Contact ----------
  contactSection: {
    titre: "Contact",
    texte: "Vous cherchez un artiste ? Écrivez-moi directement.",
    reseauxTitre: "Ailleurs",
    instagramLibelle: "Instagram",
    photo: { src: "/photos/contact", alt: "Lowgan Ellsworth de profil, casquette et micro en main, en noir et blanc", couleur: true } as Photo,
  },

  // ---------- Mentions diverses ----------
  photoAFournir: "Photo à fournir",
};

export type Site = typeof site;
