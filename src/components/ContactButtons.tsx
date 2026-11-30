"use client";

import { site } from "@content/site";
import { lienEmail, lienWhatsapp } from "@/lib/liens";
import { compterEvenement } from "@/lib/mesure";

/** Les deux boutons de contact : WhatsApp (or) et email (contour). */
export default function ContactButtons() {
  return (
    <div className="boutons">
      <a className="bouton bouton--or" href={lienWhatsapp()} target="_blank" rel="noopener noreferrer" onClick={() => compterEvenement("clic-whatsapp")}>
        {site.boutons.whatsapp}
      </a>
      <a className="bouton bouton--contour" href={lienEmail()} onClick={() => compterEvenement("clic-email")}>
        {site.boutons.email}
      </a>
    </div>
  );
}
