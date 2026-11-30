import type { Metadata, Viewport } from "next";
import { Anton, Space_Grotesk } from "next/font/google";
import { site } from "@content/site";
import "./globals.css";

// Les polices sont téléchargées au moment de la construction et servies par le site lui-même.
const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--police-titre", display: "swap" });
const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--police-texte", display: "swap" });

export const metadata: Metadata = {
  title: site.meta.titre,
  description: site.meta.description,
};

export const viewport: Viewport = {
  themeColor: "#080808",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${anton.variable} ${grotesk.variable}`}>
      <body>{children}</body>
    </html>
  );
}
