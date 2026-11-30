import { site } from "@content/site";
import PhotoDevoilee from "./PhotoDevoilee";
import Titre from "./Titre";

/** 4. Parcours, origine du nom et styles. */
export default function Journey() {
  const { parcours } = site;
  return (
    <section className="section" id="parcours" aria-labelledby="parcours-titre">
      <div className="section__grille">
        <div className="section__tete">
          <Titre id="parcours-titre" texte={parcours.titre} />
          {parcours.paragraphes.map((p) => (
            <p className="texte" key={p} data-apparition>
              {p}
            </p>
          ))}
          <h3 className="sous-titre" data-apparition>{parcours.origineTitre}</h3>
          {parcours.origine.map((p) => (
            <p className="texte" key={p} data-apparition>
              {p}
            </p>
          ))}
          <h3 className="sous-titre" data-apparition>{parcours.stylesTitre}</h3>
          <ul className="styles">
            {parcours.styles.map((s) => (
              <li key={s} data-apparition>
                {s}
              </li>
            ))}
          </ul>
        </div>
        <div className="section__corps">
          <PhotoDevoilee photo={parcours.photo} />
        </div>
      </div>
    </section>
  );
}
