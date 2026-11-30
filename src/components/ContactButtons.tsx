import { site } from "@content/site";
import { lienEmail, lienWhatsapp } from "@/lib/liens";

/** Les deux boutons de contact : WhatsApp (or) et email (contour). */
export default function ContactButtons() {
  return (
    <div className="boutons">
      <a className="bouton bouton--or" href={lienWhatsapp()} target="_blank" rel="noopener noreferrer">
        {site.boutons.whatsapp}
      </a>
      <a className="bouton bouton--contour" href={lienEmail()}>
        {site.boutons.email}
      </a>
    </div>
  );
}
