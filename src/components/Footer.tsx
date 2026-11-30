import { site } from "@content/site";

/** Pied de page. Le numéro de version n'est pas affiché : il reste dans le code de la page (data-version). */
export default function Footer() {
  return (
    <footer className="pied" data-version={process.env.NEXT_PUBLIC_VERSION}>
      <span className="logo logo--petit">{site.nom}</span>
      <span className="secondaire">{site.lieu}</span>
    </footer>
  );
}
