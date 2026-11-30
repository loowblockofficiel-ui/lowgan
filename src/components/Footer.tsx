import { site } from "@content/site";

export default function Footer() {
  return (
    <footer className="pied">
      <span className="logo logo--petit">{site.nom}</span>
      <span className="secondaire">
        {site.lieu} · {site.version} {process.env.NEXT_PUBLIC_VERSION}
      </span>
    </footer>
  );
}
