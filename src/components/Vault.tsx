import { site } from "@content/site";
import ContactButtons from "./ContactButtons";

/** 3. Coffre-fort : présentation seulement, accès après échange. */
export default function Vault() {
  const { coffre } = site;
  return (
    <section className="section section--graphite" id="coffre" aria-labelledby="coffre-titre" data-apparition>
      <h2 className="titre" id="coffre-titre">{coffre.titre}</h2>
      <p className="texte">{coffre.texte}</p>
      <p className="secondaire">{coffre.statut}</p>
      <ContactButtons />
      <p className="mention">{coffre.confidentialite}</p>
    </section>
  );
}
