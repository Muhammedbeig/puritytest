import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE.name,
    short_name: "Purity Test",
    description: SITE.tagline,
    start_url: "/",
    display: "standalone",
    background_color: "#FFF8EF",
    theme_color: "#AE2B00",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
