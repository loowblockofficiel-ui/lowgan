// Compteur de visites GoatCounter : sans cookie, sans donnée personnelle.
// Rien n'est envoyé tant que NEXT_PUBLIC_ANALYTICS_ID est vide.
// Les chiffres se lisent sur https://<code>.goatcounter.com

const code = process.env.NEXT_PUBLIC_ANALYTICS_ID ?? "";

function envoyer(chemin: string, titre: string, evenement: boolean): void {
  if (!code || typeof window === "undefined") return;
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

/** Une visite de la page. */
export function compterVisite(): void {
  envoyer(window.location.pathname, document.title, false);
}

/** Un geste : écoute d'un son, clic sur un bouton de contact ou un lien. */
export function compterEvenement(nom: string): void {
  envoyer(nom, nom, true);
}
