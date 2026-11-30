import Matrice from "./Matrice";

type Props = { id: string; titre: string; texte: string };

/** Paroles d'un son : les lignes qui commencent par "#" sont des titres de partie. */
export default function Paroles({ id, titre, texte }: Props) {
  const blocs = texte.split(/\n\s*\n/);
  return (
    <div className="paroles" id={id} role="region" aria-label={titre}>
      {blocs.map((bloc, i) => {
        if (bloc.trim() === "@matrice") return <Matrice key={`matrice-${i}`} />;
        const lignes = bloc.split("\n");
        const entete = lignes[0].startsWith("#") ? lignes[0].replace(/^#\s*/, "") : null;
        const vers = entete !== null ? lignes.slice(1) : lignes;
        return (
          <div className="paroles__bloc" key={i}>
            {entete && <p className="paroles__partie">{entete}</p>}
            {vers.length > 0 && (
              <p className="paroles__vers">
                {vers.map((v, j) => (
                  <span key={j}>
                    {v}
                    <br />
                  </span>
                ))}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
