"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent, MouseEvent } from "react";
import { site } from "@content/site";
import { paroles } from "@content/paroles";
import Paroles from "./Paroles";
import Titre from "./Titre";
import { fichier } from "@/lib/liens";
import { compterEvenement } from "@/lib/mesure";

/** 83 secondes → « 1:23 ». */
function minutes(secondes: number): string {
  if (!Number.isFinite(secondes)) return "0:00";
  const s = Math.floor(secondes);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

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
  const barre = useRef<HTMLSpanElement | null>(null);
  const barreMini = useRef<HTMLSpanElement | null>(null);
  const position = useRef<HTMLInputElement | null>(null);
  const temps = useRef<HTMLSpanElement | null>(null);
  const section = useRef<HTMLElement | null>(null);
  const [sectionVisible, setSectionVisible] = useState(true);
  const verrouEcran = useRef<WakeLockSentinel | null>(null);
  const onde = useRef<HTMLSpanElement | null>(null);
  const analyse = useRef<{ ctx: AudioContext; analyseur: AnalyserNode } | null>(null);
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
    const fin = () => {
      setJoue(false);
      if (barre.current) barre.current.style.transform = "scaleX(0)";
    };
    const pause = () => setJoue(false);
    const infos = () => afficherPosition(a);
    a.addEventListener("loadedmetadata", infos);
    const lecture = () => setJoue(true);
    a.addEventListener("ended", fin);
    a.addEventListener("pause", pause);
    a.addEventListener("play", lecture);
    audio.current = a;
    return () => {
      a.pause();
      a.removeEventListener("ended", fin);
      a.removeEventListener("pause", pause);
      a.removeEventListener("play", lecture);
      a.removeEventListener("loadedmetadata", infos);
    };
  }, []);

  // Écran allumé pendant l'écoute : le téléphone ne se met pas en veille tant qu'un son joue.
  // Le verrou est rendu dès la pause ou la fin du son (et repris si on revient sur la page).
  useEffect(() => {
    if (typeof navigator === "undefined" || !("wakeLock" in navigator)) return;
    const prendre = async () => {
      if (verrouEcran.current || document.visibilityState !== "visible") return;
      try {
        const v = await navigator.wakeLock.request("screen");
        verrouEcran.current = v;
        v.addEventListener("release", () => {
          if (verrouEcran.current === v) verrouEcran.current = null;
        });
      } catch {
        verrouEcran.current = null;
      }
    };
    const rendre = () => {
      void verrouEcran.current?.release();
      verrouEcran.current = null;
    };
    if (!joue) {
      rendre();
      return;
    }
    void prendre();
    const auRetour = () => {
      if (document.visibilityState === "visible") void prendre();
    };
    document.addEventListener("visibilitychange", auRetour);
    return () => document.removeEventListener("visibilitychange", auRetour);
  }, [joue]);

  // Écran verrouillé et notifications : titre, nom de l'artiste, cover, lecture et pause.
  useEffect(() => {
    if (typeof navigator === "undefined" || !("mediaSession" in navigator) || typeof MediaMetadata === "undefined") return;
    const e = site.extraits.liste.find((x) => x.id === enCours);
    if (!e) return;
    const cover = e.cover ? new URL(fichier(e.cover), window.location.href).href : undefined;
    navigator.mediaSession.metadata = new MediaMetadata({
      title: e.titre,
      artist: site.nom,
      artwork: cover ? [{ src: cover, sizes: "192x192", type: "image/webp" }] : [],
    });
    navigator.mediaSession.setActionHandler("play", () => void audio.current?.play());
    navigator.mediaSession.setActionHandler("pause", () => audio.current?.pause());
    try {
      navigator.mediaSession.setActionHandler("seekbackward", () => sauter(-15));
      navigator.mediaSession.setActionHandler("seekforward", () => sauter(15));
    } catch {
      /* commandes non prises en charge par ce téléphone */
    }
  }, [enCours]);

  // Le mini-lecteur n'apparaît que quand la liste des sons n'est plus à l'écran.
  useEffect(() => {
    const el = section.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(([e]) => setSectionVisible(e.isIntersecting), { threshold: 0.05 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Pendant la lecture : la barre or avance en continu et l'onde suit le son.
  useEffect(() => {
    const a = audio.current;
    if (!a || !joue) return;
    const mouvementReduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const donnees = analyse.current ? new Uint8Array(analyse.current.analyseur.frequencyBinCount) : null;
    let image = 0;
    const tick = () => {
      afficherPosition(a);
      if (!mouvementReduit && analyse.current && donnees && onde.current) {
        analyse.current.analyseur.getByteFrequencyData(donnees);
        const barres = onde.current.children;
        for (let i = 0; i < barres.length; i++) {
          const v = donnees[Math.min(donnees.length - 1, i * 2 + 1)] / 255;
          (barres[i] as HTMLElement).style.transform = `scaleY(${0.12 + v * 0.88})`;
        }
      }
      image = requestAnimationFrame(tick);
    };
    image = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(image);
  }, [joue, enCours]);

  /** Branche l'analyse du son (pour l'onde) au premier toucher. Si le téléphone ne sait pas faire, le son joue quand même. */
  function preparerAnalyse(a: HTMLAudioElement) {
    if (analyse.current) {
      void analyse.current.ctx.resume();
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    try {
      const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) return;
      const ctx = new Ctx();
      const source = ctx.createMediaElementSource(a);
      const analyseur = ctx.createAnalyser();
      analyseur.fftSize = 64;
      analyseur.smoothingTimeConstant = 0.8;
      source.connect(analyseur);
      analyseur.connect(ctx.destination);
      void ctx.resume();
      analyse.current = { ctx, analyseur };
    } catch {
      analyse.current = null;
    }
  }

  /** Met à jour la jauge, la barre et le temps affiché d'après la position du son. */
  function afficherPosition(a: HTMLAudioElement) {
    if (!a.duration) return;
    const ratio = a.currentTime / a.duration;
    const t = `scaleX(${ratio})`;
    if (barre.current) barre.current.style.transform = t;
    if (barreMini.current) barreMini.current.style.transform = t;
    if (position.current && document.activeElement !== position.current) position.current.value = String(Math.round(ratio * 1000));
    if (temps.current) temps.current.textContent = `${minutes(a.currentTime)} / ${minutes(a.duration)}`;
  }

  /** Recule ou avance de quelques secondes. */
  function sauter(secondes: number) {
    const a = audio.current;
    if (!a || !a.duration) return;
    a.currentTime = Math.min(Math.max(a.currentTime + secondes, 0), a.duration - 0.25);
    afficherPosition(a);
  }

  /** La jauge glissée au doigt ou à la souris. */
  function allerA(valeur: string) {
    const a = audio.current;
    if (!a || !a.duration) return;
    a.currentTime = (Number(valeur) / 1000) * a.duration;
    afficherPosition(a);
  }

  function basculer(id: string, src: string) {
    const a = audio.current;
    if (!a) return;
    preparerAnalyse(a);
    if (enCours === id) {
      if (a.paused) void a.play();
      else a.pause();
      return;
    }
    a.pause();
    a.src = fichier(src);
    compterEvenement(`ecoute-${id}`);
    if (barre.current) barre.current.style.transform = "scaleX(0)";
    if (barreMini.current) barreMini.current.style.transform = "scaleX(0)";
    setEnCours(id);
    void a.play();
  }

  const courant = extraits.liste.find((e) => e.id === enCours) ?? null;

  return (
    <section className="section" id="extraits" aria-labelledby="extraits-titre" ref={section}>
      <div className="section__grille">
      <div className="section__tete section__tete--collante">
        <Titre id="extraits-titre" texte={extraits.titre} />
        <p className="intro" data-apparition>{extraits.intro}</p>
      </div>
      <div className="section__corps">
      <ol className="lecteur">
        {extraits.liste.map((e) => {
          const actif = enCours === e.id;
          const lecture = actif && joue;
          return (
            <li key={e.id} className={`piste${actif ? " piste--active" : ""}`} data-apparition>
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
                {actif ? (
                  <div className="piste__controle">
                    <div className="piste__curseur">
                      <span className="piste__barre" aria-hidden="true">
                        <span ref={barre} style={{ transform: "scaleX(0)" }} />
                      </span>
                      <input
                        ref={position}
                        className="piste__jauge"
                        type="range"
                        min={0}
                        max={1000}
                        step={1}
                        defaultValue={0}
                        aria-label={`${boutons.position} : ${e.titre}`}
                        onInput={(ev: FormEvent<HTMLInputElement>) => allerA(ev.currentTarget.value)}
                      />
                    </div>
                    <div className="piste__sauts">
                      <button type="button" className="piste__saut" onClick={() => sauter(-15)} aria-label={boutons.reculerLong}>
                        {boutons.reculer}
                      </button>
                      <span className="piste__temps" ref={temps} aria-hidden="true">
                        0:00
                      </span>
                      <button type="button" className="piste__saut" onClick={() => sauter(15)} aria-label={boutons.avancerLong}>
                        {boutons.avancer}
                      </button>
                    </div>
                  </div>
                ) : (
                  <span className="piste__barre" aria-hidden="true">
                    <span style={{ transform: "scaleX(0)" }} />
                  </span>
                )}
                {actif && (
                  <span className="piste__onde" ref={onde} aria-hidden="true">
                    {Array.from({ length: 16 }, (_, i) => (
                      <span key={i} />
                    ))}
                  </span>
                )}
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
      </div>
      </div>
      {courant && (
        <div
          className={`mini${!sectionVisible ? " mini--visible" : ""}`}
          role="region"
          aria-label={site.navigation.miniLecteur}
          aria-hidden={sectionVisible}
        >
          {courant.cover && (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="mini__cover" src={fichier(courant.cover)} alt="" width={44} height={44} />
          )}
          <span className="mini__titre">{courant.titre}</span>
          <button type="button" className="mini__saut" tabIndex={sectionVisible ? -1 : 0} onClick={() => sauter(-15)} aria-label={boutons.reculerLong}>
            {boutons.reculer}
          </button>
          <button
            type="button"
            className="mini__bouton"
            tabIndex={sectionVisible ? -1 : 0}
            onClick={() => courant.fichier && basculer(courant.id, courant.fichier)}
            aria-label={`${joue ? boutons.pause : boutons.lecture} : ${courant.titre}`}
          >
            {joue ? <IconePause /> : <IconeLecture />}
          </button>
          <button type="button" className="mini__saut" tabIndex={sectionVisible ? -1 : 0} onClick={() => sauter(15)} aria-label={boutons.avancerLong}>
            {boutons.avancer}
          </button>
          <span className="mini__barre" aria-hidden="true">
            <span ref={barreMini} style={{ transform: "scaleX(0)" }} />
          </span>
        </div>
      )}
    </section>
  );
}
