// Compteur de visites GoatCounter : sans cookie, sans donnée personnelle.
// Rien n'est envoyé tant que NEXT_PUBLIC_ANALYTICS_ID est vide.
// Les chiffres se lisent sur https://<code>.goatcounter.com
//
// Liens par contact : https://lowganellsworth.africa/?de=getafrica
// Le mot après « de= » (choisi par l'artiste, jamais une donnée sur la personne) est ajouté
// à la visite et aux écoutes, pour savoir quel lien envoyé a été ouvert.

const code = process.env.NEXT_PUBLIC_ANALYTICS_ID ?? "";

// Ne pas compter l'artiste lui-même : ouvrir une fois https://lowganellsworth.africa/?moi=1
// sur chaque appareil (téléphone, ordinateur). Pour être de nouveau compté : ?moi=0
function cestMoi(): boolean {
  try {
    const moi = new URLSearchParams(window.location.search).get("moi");
    if (moi === "1") window.localStorage.setItem("pas-compte", "1");
    if (moi === "0") window.localStorage.removeItem("pas-compte");
    return window.localStorage.getItem("pas-compte") === "1";
  } catch {
    return false;
  }
}

/** Le mot du lien personnel (?de=…), limité à des lettres, chiffres et tirets. */
function source(): string {
  if (typeof window === "undefined") return "";
  const de = new URLSearchParams(window.location.search).get("de") ?? "";
  return de.toLowerCase().replace(/[^a-z0-9-]/g, "").slice(0, 30);
}

function envoyer(chemin: string, titre: string, evenement: boolean): void {
  if (!code || typeof window === "undefined" || cestMoi()) return;
  const params = new URLSearchParams({
    p: chemin,
    t: titre,
    e: evenement ? "true" : "false",
    rnd: Math.random().toString(36).slice(2),
  });
  if (!evenement && document.referrer) params.set("r", document.referrer);
  const img = new Image();
  img.src = `https://${code}.goatcounter.com/count?${params.toString()}`;
}

/** Une visite de la page (avec le lien personnel s'il y en a un). */
export function compterVisite(): void {
  const de = source();
  envoyer(de ? `${window.location.pathname}?de=${de}` : window.location.pathname, document.title, false);
}

/** Un geste : écoute d'un son, clic sur un bouton de contact ou un lien. */
export function compterEvenement(nom: string): void {
  const de = source();
  const libelle = de ? `${nom} (${de})` : nom;
  envoyer(libelle, libelle, true);
}
