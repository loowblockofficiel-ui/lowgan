// Animations du site (charte.md, section « Animation ») : GSAP + ScrollTrigger, chargés après le contenu.
// Position, échelle et opacité seulement. Rien ne se lance si l'appareil demande moins de mouvement.
// Le contenu est lisible sans JavaScript : un élément n'est masqué qu'au moment où son animation est prête,
// et seulement s'il est encore sous l'écran (rien ne disparaît sous les yeux du visiteur).

export async function lancerAnimations(): Promise<() => void> {
  const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
  gsap.registerPlugin(ScrollTrigger);

  const economieDonnees = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
  const sousLEcran = (el: Element) => el.getBoundingClientRect().top > window.innerHeight * 0.92;
  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    // 1. Moment immersif (un seul pour tout le site) : l'accueil cinéma.
    //    La photo passe de l'ombre à la lumière et se rapproche pendant un court défilement.
    const scene = document.querySelector<HTMLElement>("[data-immersion]");
    const photo = scene?.querySelector(".accueil__photo");
    const voile = scene?.querySelector("[data-voile]");
    const texte = scene?.querySelector("[data-texte]");
    if (scene && photo && voile && texte && !economieDonnees) {
      gsap
        .timeline({ scrollTrigger: { trigger: scene, start: "top top", end: "+=70%", scrub: true, pin: true } })
        .fromTo(voile, { opacity: 0.82 }, { opacity: 0.4, ease: "none" }, 0)
        .fromTo(photo, { scale: 1 }, { scale: 1.12, ease: "none" }, 0)
        .fromTo(texte, { y: 0 }, { y: -24, ease: "none" }, 0);
    }

    // 2. Fil de lecture : un filet or en haut de l'écran avance avec la page.
    const fil = document.querySelector("[data-fil]");
    if (fil) {
      gsap.to(fil, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { start: 0, end: "max", scrub: 0.2 },
      });
    }

    // 3. Grands titres : le mot monte depuis une ligne invisible.
    gsap.utils.toArray<HTMLElement>("[data-titre]").forEach((t) => {
      if (!sousLEcran(t)) return;
      gsap.set(t, { yPercent: 110 });
      ScrollTrigger.create({
        trigger: t,
        start: "top 90%",
        once: true,
        onEnter: () => gsap.to(t, { yPercent: 0, duration: 0.8, ease: "power4.out" }),
      });
    });

    // 4. Éléments en cascade : sons, paragraphes, styles, boutons, liens.
    const cascade = gsap.utils.toArray<HTMLElement>("[data-apparition]").filter(sousLEcran);
    gsap.set(cascade, { opacity: 0, y: 24 });
    ScrollTrigger.batch(cascade, {
      start: "top 92%",
      once: true,
      onEnter: (lot) => gsap.to(lot, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out", stagger: 0.08 }),
    });

    // 5. Photos de section : un rideau noir glisse vers le haut, la photo se pose.
    gsap.utils.toArray<HTMLElement>("[data-devoile]").forEach((cadre) => {
      const rideau = cadre.querySelector(".photo-rideau");
      const img = cadre.querySelector(".photo");
      if (!rideau || !img || !sousLEcran(cadre)) return;
      gsap.set(rideau, { opacity: 1, yPercent: 0 });
      gsap.set(img, { scale: 1.15 });
      ScrollTrigger.create({
        trigger: cadre,
        start: "top 80%",
        once: true,
        onEnter: () => {
          gsap.to(rideau, { yPercent: -101, duration: 0.9, ease: "power3.inOut" });
          gsap.to(img, { scale: 1, duration: 1.2, ease: "power3.out" });
        },
      });
    });

    // 6. Filets or du coffre-fort : ils se tracent à l'arrivée sur la section.
    gsap.utils.toArray<HTMLElement>("[data-filet]").forEach((f) => {
      if (!sousLEcran(f)) return;
      gsap.set(f, { scaleX: 0 });
      ScrollTrigger.create({
        trigger: f,
        start: "top 95%",
        once: true,
        onEnter: () => gsap.to(f, { scaleX: 1, duration: 0.9, ease: "power3.inOut" }),
      });
    });
  });

  return () => mm.revert();
}
