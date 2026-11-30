"use client";

import { useEffect } from "react";
import { compterVisite } from "@/lib/mesure";

/** Compte une visite à l'ouverture de la page. N'affiche rien. */
export default function Mesure() {
  useEffect(() => {
    compterVisite();
  }, []);
  return null;
}
