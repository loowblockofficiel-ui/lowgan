"use client";

import { site } from "@content/site";
import { rempli } from "@/lib/liens";
import { compterEvenement } from "@/lib/mesure";
import ContactButtons from "./ContactButtons";
import Photo from "./Photo";

/** 5. Contact : WhatsApp, email, puis Instagram et clips. */
export default function Contact() {
  const { contactSection, contact, liens } = site;
  const clips = liens.youtube.filter((c) => rempli(c.url));
  const aDesLiens = rempli(liens.instagram) || clips.length > 0;
  return (
    <section className="section" id="contact" aria-labelledby="contact-titre" data-apparition>
      <h2 className="titre" id="contact-titre">{contactSection.titre}</h2>
      <Photo photo={contactSection.photo} className="photo--section" />
      <p className="texte">{contactSection.texte}</p>
      <ContactButtons />
      <p className="secondaire">
        {contact.whatsappAffiche} · {contact.email} · {site.lieu}
      </p>
      {aDesLiens && (
        <>
          <h3 className="sous-titre">{contactSection.reseauxTitre}</h3>
          <ul className="reseaux">
            {rempli(liens.instagram) && (
              <li>
                <a href={liens.instagram} target="_blank" rel="noopener noreferrer" onClick={() => compterEvenement("clic-instagram")}>
                  {contactSection.instagramLibelle}
                </a>
              </li>
            )}
            {clips.map((c, i) => (
              <li key={c.url}>
                <a href={c.url} target="_blank" rel="noopener noreferrer" onClick={() => compterEvenement(`clic-youtube-${i + 1}`)}>
                  {c.titre}
                </a>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
