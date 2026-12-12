import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "ZenGcar · New cars on a 5-year lease in Hisar",
    short_name: "ZenGcar",
    description: "Pay once, drive a brand-new car for five years, return it and get 50% of what you paid back.",
    start_url: "/",
    display: "browser",
    background_color: "#0e1a2e",
    theme_color: "#0e1a2e",
    lang: "en-IN",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
