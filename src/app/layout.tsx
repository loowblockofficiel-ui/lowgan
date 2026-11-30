import type { Metadata, Viewport } from "next";
import { Anton, Space_Grotesk } from "next/font/google";
import { site } from "@content/site";
import Mesure from "@/components/Mesure";
import Animations from "@/components/Animations";
import "./globals.css";

// Les polices sont téléchargées au moment de la construction et servies par le site lui-même.
const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--police-titre", display: "swap" });
const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--police-texte", display: "swap" });

const image = `${site.url}${site.meta.imagePartage}`;

export const metadata: Metadata = {
  title: site.meta.titre,
  description: site.meta.description,
  // Page envoyée à la main : les moteurs de recherche ne l'affichent pas (décision du fondateur).
  robots: { index: false, follow: false },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: `${site.url}/`,
    siteName: site.nom,
    title: site.meta.titre,
    description: site.meta.description,
    images: [{ url: image, width: 1200, height: 630, alt: site.meta.imagePartageAlt }],
  },
  twitter: {
    card: "summary_large_image",
    title: site.meta.titre,
    description: site.meta.description,
    images: [image],
  },
};

export const viewport: Viewport = {
  themeColor: "#080808",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${anton.variable} ${grotesk.variable}`}>
      <body>
        {children}
        <Mesure />
        <Animations />
      </body>
    </html>
  );
}
