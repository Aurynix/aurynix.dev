import type { MetadataRoute } from "next";
import { site } from "@/data/site";

// Theme colours are the light --bg and --accent tokens from globals.css.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.name,
    description: "AI products for sales and business teams, built in Palestine.",
    start_url: "/",
    display: "browser",
    background_color: "#FBF8F1",
    theme_color: "#8C1C24",
    icons: [
      { src: "/brand/favicon.ico", sizes: "32x32", type: "image/x-icon" },
      { src: "/brand/aurynix-app-icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/brand/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
      { src: "/brand/aurynix-app-icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
    ],
  };
}
