"use client";

import { useEffect, useState } from "react";
import { site } from "@content/site";

/**
 * Navigation en bas de l'écran : elle monte quand on quitte l'accueil,
 * et un repère or glisse sous la section où l'on se trouve.
 */
export default function Navigation() {
  const { navigation } = site;
  const [visible, setVisible] = useState(false);
  const [actif, setActif] = useState<string | null>(null);

  useEffect(() => {
    const surScroll = () => setVisible(window.scrollY > window.innerHeight * 0.6);
    surScroll();
    window.addEventListener("scroll", surScroll, { passive: true });

    let obs: IntersectionObserver | undefined;
    if (typeof IntersectionObserver !== "undefined") {
      obs = new IntersectionObserver(
        (entrees) => {
          for (const e of entrees) if (e.isIntersecting) setActif(e.target.id);
        },
        { rootMargin: "-45% 0px -50% 0px" },
      );
      for (const l of navigation.liens) {
        const el = document.getElementById(l.id);
        if (el) obs.observe(el);
      }
    }
    return () => {
      window.removeEventListener("scroll", surScroll);
      obs?.disconnect();
    };
  }, [navigation.liens]);

  const index = navigation.liens.findIndex((l) => l.id === actif);

  return (
    <nav className={`nav${visible ? " nav--visible" : ""}`} aria-label={navigation.libelle}>
      <ul className="nav__liste">
        {navigation.liens.map((l) => (
          <li key={l.id}>
            <a href={`#${l.id}`} className={`nav__lien${actif === l.id ? " nav__lien--actif" : ""}`} aria-current={actif === l.id ? "true" : undefined}>
              {l.texte}
            </a>
          </li>
        ))}
      </ul>
      <span
        className="nav__repere"
        aria-hidden="true"
        style={{ transform: `translateX(${Math.max(index, 0) * 100}%)`, opacity: index < 0 ? 0 : 1, width: `${100 / navigation.liens.length}%` }}
      />
    </nav>
  );
}
