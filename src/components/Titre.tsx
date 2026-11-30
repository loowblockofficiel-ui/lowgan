/** Grand titre de section en Anton : le texte monte depuis une ligne invisible quand il arrive à l'écran. */
export default function Titre({ id, texte }: { id: string; texte: string }) {
  return (
    <h2 className="titre" id={id}>
      <span className="titre__masque">
        <span className="titre__texte" data-titre>
          {texte}
        </span>
      </span>
    </h2>
  );
}
