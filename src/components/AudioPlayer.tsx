"use client";

import { useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import { site } from "@content/site";
import { paroles } from "@content/paroles";
import Paroles from "./Paroles";
import { fichier } from "@/lib/liens";
import { compterEvenement } from "@/lib/mesure";

function IconeLecture() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path d="M7 4.5v15l12-7.5z" fill="currentColor" />
    </svg>
  );
}

function IconePause() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <rect x="6" y="4.5" width="4" height="15" fill="currentColor" />
      <rect x="14" y="4.5" width="4" height="15" fill="currentColor" />
    </svg>
  );
}

/** 2. Sélection audio : un seul extrait joue à la fois. */
export default function AudioPlayer() {
  const { extraits, boutons } = site;
  const audio = useRef<HTMLAudioElement | null>(null);
  const [enCours, setEnCours] = useState<string | null>(null);
  const [joue, setJoue] = useState(false);
  const [progression, setProgression] = useState(0);
  const [textesOuverts, setTextesOuverts] = useState<string[]>([]);

  /** Ouvre ou ferme les paroles d'un son sans faire bouger la page : le bouton touché reste sous le doigt. */
  function basculerTexte(id: string, bouton: HTMLElement) {
    const avant = bouton.getBoundingClientRect().top;
    setTextesOuverts(textesOuverts.includes(id) ? textesOuverts.filter((t) => t !== id) : [...textesOuverts, id]);
    requestAnimationFrame(() => {
      const apres = bouton.getBoundingClientRect().top;
      if (apres !== avant) window.scrollBy(0, apres - avant);
    });
  }

  /** Ferme les paroles depuis le bas du texte et ramène la vue sur le son. */
  function fermerDepuisLeBas(id: string, bouton: HTMLElement) {
    const piste = bouton.closest(".piste");
    setTextesOuverts(textesOuverts.filter((t) => t !== id));
    requestAnimationFrame(() => {
      if (piste instanceof HTMLElement && piste.getBoundingClientRect().top < 0) {
        piste.scrollIntoView({ block: "start" });
      }
    });
  }

  useEffect(() => {
    const a = new Audio();
    a.preload = "none";
    const maj = () => setProgression(a.duration ? a.currentTime / a.duration : 0);
    const fin = () => {
      setJoue(false);
      setProgression(0);
    };
    a.addEventListener("timeupdate", maj);
    a.addEventListener("ended", fin);
    a.addEventListener("pause", () => setJoue(false));
    a.addEventListener("play", () => setJoue(true));
    audio.current = a;
    return () => {
      a.pause();
      a.removeEventListener("timeupdate", maj);
      a.removeEventListener("ended", fin);
    };
  }, []);

  function basculer(id: string, src: string) {
    const a = audio.current;
    if (!a) return;
    if (enCours === id) {
      if (a.paused) void a.play();
      else a.pause();
      return;
    }
    a.pause();
    a.src = fichier(src);
    compterEvenement(`ecoute-${id}`);
    setEnCours(id);
    setProgression(0);
    void a.play();
  }

  return (
    <section className="section" id="extraits" aria-labelledby="extraits-titre">
      <h2 className="titre" id="extraits-titre">{extraits.titre}</h2>
      <p className="intro">{extraits.intro}</p>
      <ol className="lecteur">
        {extraits.liste.map((e) => {
          const actif = enCours === e.id;
          const lecture = actif && joue;
          return (
            <li key={e.id} className={`piste${actif ? " piste--active" : ""}`}>
              {e.fichier ? (
                <button
                  type="button"
                  className="piste__bouton"
                  onClick={() => basculer(e.id, e.fichier as string)}
                  aria-label={`${lecture ? boutons.pause : boutons.lecture} : ${e.titre}`}
                  aria-pressed={lecture}
                >
                  {e.cover && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img className="piste__cover" src={fichier(e.cover)} alt="" width={72} height={72} loading="lazy" decoding="async" />
                  )}
                  <span className="piste__icone">{lecture ? <IconePause /> : <IconeLecture />}</span>
                </button>
              ) : (
                <span className="piste__bouton piste__bouton--vide" aria-hidden="true">
                  <span className="piste__icone"><IconeLecture /></span>
                </span>
              )}
              <div className="piste__infos">
                <span className="piste__titre">{e.titre}</span>
                <span className="piste__details">
                  {e.style} · {e.lieu}
                  {!e.fichier && <span className="piste__manque"> · {boutons.sonAFournir}</span>}
                </span>
                <span className="piste__barre" aria-hidden="true">
                  <span style={{ width: `${actif ? progression * 100 : 0}%` }} />
                </span>
              </div>
              {paroles[e.id] && (
                <button
                  type="button"
                  className="piste__texte"
                  aria-expanded={textesOuverts.includes(e.id)}
                  aria-controls={`paroles-${e.id}`}
                  onClick={(ev: MouseEvent<HTMLButtonElement>) => basculerTexte(e.id, ev.currentTarget)}
                >
                  {textesOuverts.includes(e.id) ? boutons.fermerTexte : boutons.lireTexte}
                </button>
              )}
              {paroles[e.id] && textesOuverts.includes(e.id) && (
                <div className="paroles__cadre">
                  <Paroles id={`paroles-${e.id}`} titre={e.titre} texte={paroles[e.id]} />
                  <button type="button" className="piste__texte paroles__fermer" onClick={(ev: MouseEvent<HTMLButtonElement>) => fermerDepuisLeBas(e.id, ev.currentTarget)}>
                    {boutons.fermerTexte}
                  </button>
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
