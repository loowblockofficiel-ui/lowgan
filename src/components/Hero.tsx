import { site } from "@content/site";
import Photo from "./Photo";

/** 1. Accueil : le nom, une phrase, une vraie photo, un bouton. */
export default function Hero() {
  const { accueil } = site;
  return (
    <section className="accueil" id="accueil" aria-label={site.nom}>
      <Photo photo={accueil.photo} className="accueil__photo" prioritaire tailles="(min-width: 900px) 50vw, 100vw" />
      <div className="accueil__texte">
        <h1 className="logo">{site.nom}</h1>
        <p className="accueil__metier">
          {site.metier}, <span className="or">{site.lieu}</span>.
        </p>
        <p className="accueil__accroche">{accueil.accroche}</p>
        <a className="bouton bouton--or" href="#extraits">
          {site.boutons.ecouter}
        </a>
      </div>
    </section>
  );
}
