import { site } from "@content/site";
import ContactButtons from "./ContactButtons";
import Titre from "./Titre";

/** 3. Coffre-fort : présentation seulement, accès après échange. */
export default function Vault() {
  const { coffre } = site;
  return (
    <section className="section section--graphite" id="coffre" aria-labelledby="coffre-titre">
      <span className="filet-or" data-filet aria-hidden="true" />
      <div className="section__grille">
        <div className="section__tete">
          <Titre id="coffre-titre" texte={coffre.titre} />
        </div>
        <div className="section__corps">
          <p className="texte texte--grand" data-apparition>{coffre.texte}</p>
          <p className="secondaire" data-apparition>{coffre.statut}</p>
          <div data-apparition>
            <ContactButtons />
          </div>
          <p className="mention" data-apparition>{coffre.confidentialite}</p>
        </div>
      </div>
      <span className="filet-or filet-or--bas" data-filet aria-hidden="true" />
    </section>
  );
}
