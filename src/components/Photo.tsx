import type { Photo as PhotoType } from "@content/site";
import { site } from "@content/site";
import { fichier } from "@/lib/liens";

type Props = { photo: PhotoType; className?: string; prioritaire?: boolean; tailles?: string };

/** Affiche une vraie photo, ou un emplacement gris « PHOTO À FOURNIR ». */
export default function Photo({ photo, className = "", prioritaire = false, tailles = "(min-width: 700px) 640px, 100vw" }: Props) {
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
      className={`photo ${photo.couleur ? "photo--couleur " : ""}${className}`}
      src={fichier(`${photo.src}-640.webp`)}
      srcSet={`${fichier(`${photo.src}-640.webp`)} 640w, ${fichier(`${photo.src}-1080.webp`)} 1080w`}
      sizes={tailles}
      alt={photo.alt}
      loading={prioritaire ? "eager" : "lazy"}
      fetchPriority={prioritaire ? "high" : "auto"}
      decoding="async"
    />
  );
}
