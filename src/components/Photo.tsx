import type { Photo as PhotoType } from "@content/site";
import { site } from "@content/site";
import { fichier } from "@/lib/liens";

type Props = { photo: PhotoType; className?: string; prioritaire?: boolean };

/** Affiche une vraie photo, ou un emplacement gris « PHOTO À FOURNIR ». */
export default function Photo({ photo, className = "", prioritaire = false }: Props) {
  if (!photo.src) {
    return (
      <div className={`photo photo--vide ${className}`} role="img" aria-label={`${site.photoAFournir} : ${photo.alt}`}>
        <span>{site.photoAFournir}</span>
      </div>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={`photo ${className}`}
      src={fichier(photo.src)}
      alt={photo.alt}
      loading={prioritaire ? "eager" : "lazy"}
      decoding="async"
    />
  );
}
