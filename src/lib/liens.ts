import { site } from "@content/site";

/** Lien qui ouvre une conversation WhatsApp avec le message prérempli. */
export function lienWhatsapp(): string {
  const { whatsappNumero, whatsappMessage } = site.contact;
  return `https://wa.me/${whatsappNumero}?text=${encodeURIComponent(whatsappMessage)}`;
}

/** Lien qui ouvre un email prérempli. */
export function lienEmail(): string {
  const { email, emailObjet } = site.contact;
  return `mailto:${email}?subject=${encodeURIComponent(emailObjet)}`;
}

/** Ajoute le préfixe de l'adresse provisoire aux fichiers de public/. */
export function fichier(chemin: string): string {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${chemin}`;
}

/** Vrai si le lien est rempli. */
export function rempli(valeur: string | null | undefined): valeur is string {
  return typeof valeur === "string" && valeur.trim() !== "";
}
