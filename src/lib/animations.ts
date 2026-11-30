// Animations du site (charte.md, section « Animation ») : GSAP + ScrollTrigger, chargés après le contenu.
// Seulement position et opacité. Rien ne se lance si l'appareil demande moins de mouvement.
// Le contenu reste lisible sans JavaScript : les blocs ne sont masqués qu'au moment où l'animation démarre.

export async function lancerAnimations(): Promise<() => void> {
  const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
  gsap.registerPlugin(ScrollTrigger);

  const mm = gsap.matchMedia();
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

  return () => mm.revert();
}
