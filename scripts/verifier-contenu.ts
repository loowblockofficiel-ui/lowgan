// Vérifie le fichier de contenu avant chaque publication.
// Si un lien est vide, un fichier manque ou un « à fournir » traîne, la publication s'arrête.
import { existsSync } from "node:fs";
import { join } from "node:path";
import { site } from "../content/site.ts";
import { paroles } from "../content/paroles.ts";

const racine = join(import.meta.dirname, "..");
const erreurs: string[] = [];
const verifier = (ok: boolean, message: string) => {
  if (!ok) erreurs.push(message);
};
const rempli = (v: unknown) => typeof v === "string" && v.trim() !== "";
const lienWeb = (v: unknown) => typeof v === "string" && /^https:\/\/\S+$/.test(v.trim());
const fichierPublic = (chemin: string) => existsSync(join(racine, "public", chemin));

// Contacts
verifier(/^\d{8,15}$/.test(site.contact.whatsappNumero), "Numéro WhatsApp : chiffres seulement, sans + ni espace.");
verifier(rempli(site.contact.whatsappMessage), "Message WhatsApp vide.");
verifier(/^\S+@\S+\.\S+$/.test(site.contact.email), "Adresse email invalide.");
verifier(lienWeb(site.url) && !site.url.endsWith("/"), "Adresse du site invalide (https://…, sans / à la fin).");

// Liens : un bouton ne doit jamais rester vide
verifier(lienWeb(site.liens.instagram), "Lien Instagram vide ou invalide.");
site.liens.youtube.forEach((c, i) => {
  verifier(lienWeb(c.url), `Lien YouTube n°${i + 1} vide ou invalide.`);
  verifier(rempli(c.titre), `Titre du clip YouTube n°${i + 1} vide.`);
});

// Sons, covers, paroles
const ids = new Set<string>();
for (const e of site.extraits.liste) {
  verifier(!ids.has(e.id), `Son en double : ${e.id}.`);
  ids.add(e.id);
  verifier(rempli(e.titre) && rempli(e.style) && rempli(e.lieu), `Son « ${e.id} » : titre, style ou lieu vide.`);
  verifier(e.fichier !== null && fichierPublic(e.fichier), `Son « ${e.titre} » : fichier MP3 introuvable.`);
  if (e.cover) verifier(fichierPublic(e.cover), `Son « ${e.titre} » : cover introuvable.`);
}
for (const cle of Object.keys(paroles)) {
  verifier(ids.has(cle), `Paroles « ${cle} » rattachées à aucun son.`);
}

// Photos et image de partage
for (const photo of [site.accueil.photo, site.parcours.photo, site.contactSection.photo]) {
  if (photo.src) {
    verifier(fichierPublic(`${photo.src}-640.webp`) && fichierPublic(`${photo.src}-1080.webp`), `Photo ${photo.src} introuvable.`);
    verifier(rempli(photo.alt), `Photo ${photo.src} : description vide.`);
  }
}
verifier(fichierPublic(site.meta.imagePartage), "Image de partage WhatsApp introuvable.");

// Plus aucun contenu provisoire
const texte = JSON.stringify(site);
verifier(!/à fournir/i.test(texte.replace(site.boutons.sonAFournir, "").replace(site.photoAFournir, "")), "Il reste un « à fournir » dans le contenu.");

if (erreurs.length > 0) {
  console.error("Contenu à corriger avant publication :\n- " + erreurs.join("\n- "));
  process.exit(1);
}
console.log(`Contenu vérifié : ${site.extraits.liste.length} sons, liens et fichiers en place.`);
