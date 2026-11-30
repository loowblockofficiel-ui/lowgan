// Le site est exporté en pages statiques (dossier out/) pour GitHub Pages.
// PAGES_BASE_PATH est rempli par la publication automatique tant que le site
// vit à l'adresse provisoire (…github.io/lowgan). Il devient vide avec le domaine.
const basePath = process.env.PAGES_BASE_PATH || "";

/** @type {import('next').NextConfig} */
module.exports = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    NEXT_PUBLIC_VERSION: process.env.SITE_VERSION || "dev",
  },
};
