"use client";

import { useEffect } from "react";

/** Charge les animations une fois la page affichée. N'affiche rien. */
export default function Animations() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let arreter: (() => void) | undefined;
    let annule = false;
    const demarrer = () => {
      void import("@/lib/animations").then(({ lancerAnimations }) =>
        lancerAnimations().then((stop) => {
          if (annule) stop();
          else arreter = stop;
        }),
      );
    };
    if (document.readyState === "complete") demarrer();
    else window.addEventListener("load", demarrer, { once: true });
    return () => {
      annule = true;
      window.removeEventListener("load", demarrer);
      arreter?.();
    };
  }, []);
  return null;
}
