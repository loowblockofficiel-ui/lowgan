import { site } from "@content/site";
import Photo from "./Photo";

/**
 * 1. Accueil : moment immersif du site (charte.md). La photo occupe tout l'écran, le nom par-dessus.
 * Sans animation (ou si l'appareil demande moins de mouvement), c'est une image fixe : tout est lisible tout de suite.
 */
export default function Hero() {
  const { accueil } = site;
  return (
    <section className="accueil" id="accueil" aria-label={site.nom} data-immersion>
      <div className="accueil__scene">
        <Photo photo={accueil.photo} className="accueil__photo" prioritaire tailles="100vw" />
        <div className="accueil__voile" data-voile aria-hidden="true" />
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
