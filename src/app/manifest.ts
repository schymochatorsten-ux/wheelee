import type { MetadataRoute } from "next";
import { t } from "@/i18n";

/**
 * Web-App-Manifest.
 *
 * Damit lässt sich wheelee auf den Startbildschirm legen und startet ohne
 * Browserleiste. Für eine App, die man im Auto und oft unterwegs aufruft, ist
 * das kein Beiwerk: Jeder gesparte Handgriff zählt, wenn man im Rollstuhl
 * sitzt und das Telefon in der Hand hält.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: t("meta.title"),
    short_name: "wheelee",
    description: t("meta.description"),
    start_url: "/",
    display: "standalone",
    // Dunkel ist die Vorgabe der App (`DEFAULT_THEME`); der Startbildschirm
    // soll dazu passen. Dieselbe Farbe wie `--background` im Dunkelmodus und
    // `themeColor` in `layout.tsx` – beim Ändern alle drei zusammen.
    background_color: "#131314",
    theme_color: "#131314",
    lang: "de",
    dir: "ltr",
    orientation: "any",
    categories: ["navigation", "travel", "utilities"],
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icon-maskable.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
