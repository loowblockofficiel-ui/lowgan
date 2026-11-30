import { site } from "@content/site";
import Photo from "./Photo";

/** 4. Parcours, origine du nom et styles. */
export default function Journey() {
  const { parcours } = site;
  return (
    <section className="section" id="parcours" aria-labelledby="parcours-titre" data-apparition>
      <h2 className="titre" id="parcours-titre">{parcours.titre}</h2>
      {parcours.paragraphes.map((p) => (
        <p className="texte" key={p}>{p}</p>
      ))}
      <Photo photo={parcours.photo} className="photo--section" />
      <h3 className="sous-titre">{parcours.origineTitre}</h3>
      {parcours.origine.map((p) => (
        <p className="texte" key={p}>{p}</p>
      ))}
      <h3 className="sous-titre">{parcours.stylesTitre}</h3>
      <ul className="styles">
        {parcours.styles.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
    </section>
  );
}
