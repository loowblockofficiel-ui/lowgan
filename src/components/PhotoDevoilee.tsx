import type { Photo as PhotoType } from "@content/site";
import Photo from "./Photo";

/** Photo de section : un rideau noir glisse vers le haut et la découvre. Sans animation, la photo est simplement là. */
export default function PhotoDevoilee({ photo, className = "" }: { photo: PhotoType; className?: string }) {
  return (
    <div className={`photo-cadre ${className}`} data-devoile>
      <Photo photo={photo} className="photo--section" tailles="(min-width: 1000px) 640px, (min-width: 700px) 640px, 100vw" />
      <span className="photo-rideau" aria-hidden="true" />
    </div>
  );
}
