"use client";

import { site } from "@content/site";
import { rempli } from "@/lib/liens";
import { compterEvenement } from "@/lib/mesure";
import ContactButtons from "./ContactButtons";
import PhotoDevoilee from "./PhotoDevoilee";
import Titre from "./Titre";

/** 5. Contact : WhatsApp, email, puis Instagram et clips. */
export default function Contact() {
  const { contactSection, contact, liens } = site;
  const clips = liens.youtube.filter((c) => rempli(c.url));
  const aDesLiens = rempli(liens.instagram) || clips.length > 0;
  return (
    <section className="section" id="contact" aria-labelledby="contact-titre">
      <div className="section__grille section__grille--inverse">
        <div className="section__tete">
          <Titre id="contact-titre" texte={contactSection.titre} />
          <p className="texte texte--grand" data-apparition>{contactSection.texte}</p>
          <div data-apparition>
            <ContactButtons />
          </div>
          <p className="secondaire" data-apparition>
            {contact.whatsappAffiche} · {contact.email} · {site.lieu}
          </p>
          {aDesLiens && (
            <>
              <h3 className="sous-titre" data-apparition>{contactSection.reseauxTitre}</h3>
              <ul className="reseaux">
                {rempli(liens.instagram) && (
                  <li data-apparition>
                    <a href={liens.instagram} target="_blank" rel="noopener noreferrer" onClick={() => compterEvenement("clic-instagram")}>
                      {contactSection.instagramLibelle}
                    </a>
                  </li>
                )}
                {clips.map((c, i) => (
                  <li key={c.url} data-apparition>
                    <a href={c.url} target="_blank" rel="noopener noreferrer" onClick={() => compterEvenement(`clic-youtube-${i + 1}`)}>
                      {c.titre}
                    </a>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
        <div className="section__corps">
          <PhotoDevoilee photo={contactSection.photo} />
        </div>
      </div>
    </section>
  );
}
