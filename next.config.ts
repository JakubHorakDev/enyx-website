import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Statický export — web beží na GitHub Pages (repo JakubHorakDev/enyx-website,
  // doména enyx.store). Stránka je čisto statická, žiadne server funkcie.
  output: "export",
  // Bez Next servera nie je čo optimalizovať obrázky
  images: { unoptimized: true },
};

export default nextConfig;
