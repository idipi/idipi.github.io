import { defineConfig, fontProviders } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import { SITE } from "./src/config";

// https://astro.build/config
export default defineConfig({
  site: SITE.website,
  vite: {
    plugins: [tailwindcss()],
  },
  fonts: [
    {
      name: "Schibsted Grotesk",
      cssVariable: "--font-schibsted",
      provider: fontProviders.google(),
      fallbacks: ["sans-serif"],
      weights: [300, 400, 500, 700, 800],
      styles: ["normal"],
    },
  ],
});
