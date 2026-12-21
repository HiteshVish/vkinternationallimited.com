import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "VK International Limited",
    short_name: "VK International",
    description: "IT hardware, support, and office relocation in Tuen Mun, Hong Kong.",
    start_url: "/",
    display: "browser",
    lang: "en-HK",
    background_color: "#F0EDF5",
    theme_color: "#16315F",
    icons: [{ src: "/images/logo.png", sizes: "any", type: "image/png" }],
  };
}
