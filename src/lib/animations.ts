// Animations du site (charte.md, section « Animation ») : GSAP + ScrollTrigger, chargés après le contenu.
// Seulement position et opacité. Rien ne se lance si l'appareil demande moins de mouvement.
// Le contenu reste lisible sans JavaScript : les blocs ne sont masqués qu'au moment où l'animation démarre.

export async function lancerAnimations(): Promise<() => void> {
  const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
  gsap.registerPlugin(ScrollTrigger);

  const mm = gsap.matchMedia();
  const economieDonnees = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    // Apparition des blocs au défilement : chaque section monte de 16 px en fondu, en 0,5 s.
    gsap.utils.toArray<HTMLElement>("[data-apparition]").forEach((bloc) => {
      gsap.from(bloc, {
        y: 16,
        opacity: 0,
        duration: 0.5,
        ease: "power2.out",
        scrollTrigger: { trigger: bloc, start: "top 88%", once: true },
      });
    });
  });

  // Moment immersif (un seul pour tout le site) : sur l'accueil, la photo passe de l'ombre à la pleine lumière
  // et se rapproche pendant qu'on descend. Coupé si l'appareil économise les données : l'image fixe reste.
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    const scene = document.querySelector<HTMLElement>("[data-immersion]");
    if (!scene || economieDonnees) return;
    const photo = scene.querySelector(".accueil__photo");
    const voile = scene.querySelector("[data-voile]");
    const texte = scene.querySelector("[data-texte]");
    if (!photo || !voile || !texte) return;
    gsap
      .timeline({ scrollTrigger: { trigger: scene, start: "top top", end: "+=70%", scrub: true, pin: true } })
      .fromTo(voile, { opacity: 0.82 }, { opacity: 0.4, ease: "none" }, 0)
      .fromTo(photo, { scale: 1 }, { scale: 1.12, ease: "none" }, 0)
      .fromTo(texte, { y: 0 }, { y: -24, ease: "none" }, 0);
  });

  return () => mm.revert();
}
