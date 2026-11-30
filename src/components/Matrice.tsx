"use client";

import { useEffect, useRef } from "react";

/**
 * Séparateur « matrice » dans les paroles d'Œil de lune : colonnes de signes, l'œil-lune au centre.
 * À l'ouverture des paroles, les colonnes tombent en place une seule fois (rien si l'appareil demande moins de mouvement).
 */
export default function Matrice() {
  const ref = useRef<HTMLDivElement | null>(null);
  const colonnes = [
    [3, 1, 4], [2, 5, 1], [4, 2, 3], [1, 3, 5], [5, 1, 2],
    [2, 4, 1], [3, 2, 4], [1, 5, 3], [4, 1, 2], [2, 3, 5], [5, 2, 1],
  ];

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let annule = false;
    void import("gsap").then(({ gsap }) => {
      if (annule) return;
      gsap.from(el.querySelectorAll("rect, .matrice__oeil"), {
        y: -18,
        opacity: 0,
        duration: 0.4,
        ease: "power2.out",
        stagger: { each: 0.02, from: "random" },
      });
    });
    return () => {
      annule = true;
    };
  }, []);

  return (
    <div className="matrice" aria-hidden="true" ref={ref}>
      <svg viewBox="0 0 264 72" width="264" height="72">
        {colonnes.map((col, i) => {
          const x = i * 24 + 4;
          if (i === 5) {
            return (
              <g key={i} className="matrice__oeil">
                <path d="M100 36 Q132 14 164 36 Q132 58 100 36 Z" fill="none" stroke="#EDE8DC" strokeWidth="2" />
                <circle cx="132" cy="36" r="10" fill="#D4AF37" />
                <circle cx="136" cy="34" r="9" fill="#121212" />
              </g>
            );
          }
          if (i === 4 || i === 6) return null;
          let y = 4;
          return (
            <g key={i}>
              {col.map((h, j) => {
                const hauteur = h * 4;
                const r = <rect key={j} x={x} y={y} width="4" height={hauteur} fill={j === 1 ? "#D4AF37" : "#8A8A85"} />;
                y += hauteur + 6;
                return r;
              })}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
