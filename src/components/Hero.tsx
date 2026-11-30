import { site } from "@content/site";
import Photo from "./Photo";

/**
 * 1. Accueil : moment immersif du site (charte.md). Téléphone : la photo occupe tout l'écran, le nom par-dessus.
 * Ordinateur : le nom à gauche sur le noir, la photo à droite sur toute la hauteur.
 * Sans animation, c'est une image fixe : tout est lisible tout de suite.
 */
export default function Hero() {
  const { accueil } = site;
  return (
    <section className="accueil" id="accueil" aria-label={site.nom} data-immersion>
      <div className="accueil__scene">
        <div className="accueil__image">
          <Photo photo={accueil.photo} className="accueil__photo" prioritaire tailles="(min-width: 1000px) 46vw, 100vw" />
          <div className="accueil__voile" data-voile aria-hidden="true" />
        </div>
        <div className="accueil__texte" data-texte>
          <h1 className="logo">{site.nom}</h1>
          <p className="accueil__metier">
            {site.metier}, <span className="or">{site.lieu}</span>.
          </p>
          <p className="accueil__accroche">{accueil.accroche}</p>
          <a className="bouton bouton--or" href="#extraits">
            {site.boutons.ecouter}
          </a>
        </div>
      </div>
    </section>
  );
}
